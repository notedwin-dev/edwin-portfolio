// Optional external mailbox deliverability verification.
//
// Provider: ZeroBounce Email Validation API v2 (single real-time validator).
// Free tier at time of implementation: 100 verification credits per month.
// Endpoint: GET https://api.zerobounce.net/v2/validate
//   ?api_key=<EMAIL_VALIDATION_API_KEY>&email=<address>
//
// Response fields used:
//   status: "valid" | "invalid" | "catch-all" | "unknown" | "spamtrap" |
//           "abuse" | "do_not_mail"
//   sub_status: e.g. "disposable", "role_based", "mailbox_not_found",
//               "global_suppression", "toxic", "possible_trap"
//   mx_found: "true" | "false" | boolean
//
// Fallback policy when the optional provider is not configured, times out, or
// fails (HTTP/network/quota errors, malformed response):
//   FAIL OPEN (allow) after local syntax + MX checks have already passed, so
//   the contact form stays usable and genuine inquiries are not blocked by a
//   third-party outage. Tradeoff: during an outage an undeliverable mailbox on
//   a valid domain (e.g. nonexistent @gmail.com) cannot be confirmed and may be
//   accepted; spam heuristics/AI screening, MX, rate limiting, and Turnstile
//   remain active. When the provider responds, clearly invalid/disposable/
//   abuse/spamtrap/do_not_mail addresses are rejected; catch-all/unknown/role
//   addresses are allowed conservatively to avoid blocking real users.
//
// Privacy: never log the email address or API key.

const ZEROBOUNCE_ENDPOINT = "https://api.zerobounce.net/v2/validate"
const VERIFICATION_TIMEOUT_MS = 3_500

export type EmailVerificationReason =
  | "no_key"
  | "provider_valid"
  | "provider_role"
  | "provider_catch_all"
  | "provider_unknown"
  | "provider_unavailable"
  | "invalid"
  | "disposable"
  | "spamtrap"
  | "abuse"
  | "do_not_mail"
  | "no_mx"

export interface EmailVerificationResult {
  deliverable: boolean
  reason: EmailVerificationReason
}

const ALLOWED_ROLE_SUB_STATUSES = new Set([
  "role_based",
  "role_based_catch_all",
])

const REJECT_SUB_STATUSES = new Set([
  "disposable",
  "toxic",
  "global_suppression",
  "possible_trap",
  "mailbox_not_found",
  "failed_syntax_check",
  "no_dns_entries",
  "unroutable_ip_address",
  "does_not_accept_mail",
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
    status?: unknown
    sub_status?: unknown
    mx_found?: unknown
    error?: unknown
  }

  // ZeroBounce can return an error object with HTTP 200 (bad key, no credits,
  // etc.). Treat it as unavailable and fall back safely.
  if (typeof data.error === "string" && data.error.trim()) {
    return { deliverable: true, reason: "provider_unavailable" }
  }

  if (typeof data.status !== "string") {
    return { deliverable: true, reason: "provider_unavailable" }
  }

  const status = data.status.trim().toLowerCase()
  const subStatus =
    typeof data.sub_status === "string"
      ? data.sub_status.trim().toLowerCase()
      : ""
  const mxFound = parseBooleanFlag(data.mx_found)

  if (mxFound === false) {
    return { deliverable: false, reason: "no_mx" }
  }

  if (subStatus === "disposable" || REJECT_SUB_STATUSES.has(subStatus)) {
    return {
      deliverable: false,
      reason: subStatus === "disposable" ? "disposable" : "invalid",
    }
  }

  switch (status) {
    case "valid":
      return subStatus === "role_based"
        ? { deliverable: true, reason: "provider_role" }
        : { deliverable: true, reason: "provider_valid" }
    case "catch-all":
      return { deliverable: true, reason: "provider_catch_all" }
    case "unknown":
      // Conservative: greylisting/timeouts/blocked SMTP should not block real
      // users. ZeroBounce also does not charge credits for unknown results.
      return { deliverable: true, reason: "provider_unknown" }
    case "invalid":
      return { deliverable: false, reason: "invalid" }
    case "spamtrap":
      return { deliverable: false, reason: "spamtrap" }
    case "abuse":
      return { deliverable: false, reason: "abuse" }
    case "do_not_mail":
      // Role-based shared inboxes (e.g. info@company.com) are legitimate for
      // contact inquiries; other do_not_mail reasons are unsafe to accept.
      if (ALLOWED_ROLE_SUB_STATUSES.has(subStatus)) {
        return { deliverable: true, reason: "provider_role" }
      }
      return { deliverable: false, reason: "do_not_mail" }
    default:
      return { deliverable: true, reason: "provider_unavailable" }
  }
}

export async function verifyEmailDeliverability(
  email: string
): Promise<EmailVerificationResult> {
  const apiKey = getApiKey()
  if (!apiKey) {
    return { deliverable: true, reason: "no_key" }
  }

  const url = new URL(ZEROBOUNCE_ENDPOINT)
  url.searchParams.set("api_key", apiKey)
  url.searchParams.set("email", email)

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(VERIFICATION_TIMEOUT_MS),
    })

    if (!response.ok) {
      // 401/402/403/429 (auth/quota/rate limit) and 5xx all fall back safely.
      // Never log response bodies, the email address, or the API key.
      console.warn(
        "Email verification provider request failed:",
        response.status
      )
      return { deliverable: true, reason: "provider_unavailable" }
    }

    const payload: unknown = await response.json()
    return interpretProviderResponse(payload)
  } catch (error) {
    console.warn(
      "Email verification provider unavailable:",
      error instanceof Error ? error.name : "unknown error"
    )
    return { deliverable: true, reason: "provider_unavailable" }
  }
}
