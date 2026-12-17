// Optional external mailbox deliverability verification.
//
// Provider: QuickEmailVerification REST API v1 (single real-time verifier).
// Free tier at time of implementation: 100 verification credits per day
// (daily reset, no card required).
// Endpoint: GET https://api.quickemailverification.com/v1/verify
//   ?email=<address>&apikey=<EMAIL_VALIDATION_API_KEY>
//
// Response fields used:
//   result: "valid" | "invalid" | "unknown"
//   reason: e.g. "accepted_email", "invalid_email", "invalid_domain",
//           "rejected_email", "no_mx_record", "no_connect", "timeout",
//           "unavailable_smtp", "temporarily_blocked", "exceeded_storage"
//   disposable, accept_all, role, free, safe_to_send, success:
//           booleans (or "true"/"false" strings)
//   mx_record: preferred MX host, or empty string when no MX exists
//   did_you_mean: suggested correction for likely typos
//
// Fallback policy when the optional provider is not configured, times out, or
// fails (HTTP/network/quota/non-JSON errors, success=false, malformed response):
//   FAIL OPEN (allow) after local syntax + MX checks have already passed, so
//   the contact form stays usable and genuine inquiries are not blocked by a
//   third-party outage. Tradeoff: during an outage an undeliverable mailbox on
//   a valid domain (e.g. nonexistent @gmail.com) cannot be confirmed and may be
//   accepted; spam heuristics/AI screening, MX, rate limiting, and Turnstile
//   remain active. When the provider responds, clearly invalid/undeliverable
//   and disposable addresses (plus otherwise-unsafe addresses) are rejected;
//   accept-all/catch-all, role, free-provider (e.g. Gmail), and unknown
//   addresses are allowed conservatively to avoid blocking real users.
//
// Privacy: never log the email address or API key.

const QUICKEMAILVERIFICATION_ENDPOINT =
  "https://api.quickemailverification.com/v1/verify"
const VERIFICATION_TIMEOUT_MS = 4_000

export type EmailVerificationReason =
  | "no_key"
  | "provider_valid"
  | "provider_free"
  | "provider_role"
  | "provider_catch_all"
  | "provider_unknown"
  | "provider_unavailable"
  | "invalid"
  | "disposable"
  | "unsafe"
  | "no_mx"

export interface EmailVerificationResult {
  deliverable: boolean
  reason: EmailVerificationReason
}

// Reasons that clearly mean the mailbox/domain cannot accept mail. Transient
// reasons (no_connect, timeout, unavailable_smtp, temporarily_blocked,
// unexpected_error) are intentionally excluded so unknown/transient results
// stay deliverable.
const HARD_INVALID_REASONS = new Set([
  "invalid_email",
  "invalid_domain",
  "rejected_email",
  "no_mx_record",
  "exceeded_storage",
])

function getApiKey(): string | null {
  const key = process.env.EMAIL_VALIDATION_API_KEY?.trim()
  return key ? key : null
}

function parseBooleanFlag(value: unknown): boolean | null {
  if (typeof value === "boolean") return value
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase()
    if (normalized === "true") return true
    if (normalized === "false") return false
  }
  return null
}

function interpretProviderResponse(payload: unknown): EmailVerificationResult {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { deliverable: true, reason: "provider_unavailable" }
  }

  const data = payload as {
    result?: unknown
    reason?: unknown
    disposable?: unknown
    accept_all?: unknown
    role?: unknown
    free?: unknown
    safe_to_send?: unknown
    success?: unknown
    mx_record?: unknown
    did_you_mean?: unknown
  }

  // QuickEmailVerification can return success=false with HTTP 200 for API
  // call failures (bad key, quota, etc.). Treat it as unavailable.
  const success = parseBooleanFlag(data.success)
  if (success === false) {
    return { deliverable: true, reason: "provider_unavailable" }
  }

  if (typeof data.result !== "string") {
    return { deliverable: true, reason: "provider_unavailable" }
  }

  const result = data.result.trim().toLowerCase()
  const reasonCode =
    typeof data.reason === "string" ? data.reason.trim().toLowerCase() : ""
  const disposable = parseBooleanFlag(data.disposable)
  const acceptAll = parseBooleanFlag(data.accept_all)
  const role = parseBooleanFlag(data.role)
  const free = parseBooleanFlag(data.free)
  const safeToSend = parseBooleanFlag(data.safe_to_send)
  const mxRecord =
    typeof data.mx_record === "string" ? data.mx_record.trim() : ""

  if (disposable === true) {
    return { deliverable: false, reason: "disposable" }
  }

  if (result === "invalid") {
    if (reasonCode === "no_mx_record") {
      return { deliverable: false, reason: "no_mx" }
    }
    if (HARD_INVALID_REASONS.has(reasonCode)) {
      return { deliverable: false, reason: "invalid" }
    }
    if (reasonCode === "") {
      // Preserve the documented missing-MX behavior for legacy responses that
      // omit the reason code: no MX host means no_mx, otherwise invalid.
      return {
        deliverable: false,
        reason: mxRecord === "" ? "no_mx" : "invalid",
      }
    }
    // Transient (timeout, no_connect, unavailable_smtp, temporarily_blocked,
    // unexpected_error) or unrecognized reasons do not prove the mailbox is
    // undeliverable; fail open like other provider-unknown outcomes.
    return { deliverable: true, reason: "provider_unknown" }
  }

  if (
    HARD_INVALID_REASONS.has(reasonCode) &&
    (result === "valid" || result === "unknown")
  ) {
    return {
      deliverable: false,
      reason: reasonCode === "no_mx_record" ? "no_mx" : "invalid",
    }
  }

  if (result === "unknown") {
    // Conservative: greylisting/timeouts/blocked SMTP should not block real
    // users. QuickEmailVerification does not charge credits for unknown.
    return { deliverable: true, reason: "provider_unknown" }
  }

  if (result !== "valid") {
    return { deliverable: true, reason: "provider_unavailable" }
  }

  // Catch-all/accept-all and role inboxes are risky for bulk marketing but
  // valid contact addresses for a personal portfolio form; allow them
  // conservatively even when safe_to_send is false.
  if (acceptAll === true) {
    return { deliverable: true, reason: "provider_catch_all" }
  }

  if (role === true) {
    return { deliverable: true, reason: "provider_role" }
  }

  if (free === true) {
    return { deliverable: true, reason: "provider_free" }
  }

  if (safeToSend === false) {
    return { deliverable: false, reason: "unsafe" }
  }

  return { deliverable: true, reason: "provider_valid" }
}

export async function verifyEmailDeliverability(
  email: string
): Promise<EmailVerificationResult> {
  const apiKey = getApiKey()
  if (!apiKey) {
    return { deliverable: true, reason: "no_key" }
  }

  const url = new URL(QUICKEMAILVERIFICATION_ENDPOINT)
  url.searchParams.set("email", email)
  url.searchParams.set("apikey", apiKey)

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(VERIFICATION_TIMEOUT_MS),
    })

    if (!response.ok) {
      // 400/401/402/403/429 (bad request/auth/low credits/disabled/rate limit)
      // and 5xx all fall back safely. Never log response bodies, the email
      // address, or the API key.
      console.warn(
        "Email verification provider request failed:",
        response.status
      )
      return { deliverable: true, reason: "provider_unavailable" }
    }

    let payload: unknown
    try {
      payload = await response.json()
    } catch {
      console.warn("Email verification provider returned a non-JSON response")
      return { deliverable: true, reason: "provider_unavailable" }
    }

    return interpretProviderResponse(payload)
  } catch (error) {
    console.warn(
      "Email verification provider unavailable:",
      error instanceof Error ? error.name : "unknown error"
    )
    return { deliverable: true, reason: "provider_unavailable" }
  }
}
