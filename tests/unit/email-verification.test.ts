import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { verifyEmailDeliverability } from "@/lib/email-verification"

const TEST_EMAIL = "person@example.com"
const TEST_KEY = "test-quickemailverification-key"
const originalKey = process.env.EMAIL_VALIDATION_API_KEY

type FetchPayload = Record<string, unknown>

function makeProviderResponse(
  body: unknown,
  options: { ok?: boolean; status?: number } = {}
) {
  const status = options.status ?? 200
  return {
    ok: options.ok ?? (status >= 200 && status < 300),
    status,
    json: async () => body,
  } as unknown as Response
}

function validPayload(overrides: FetchPayload = {}): FetchPayload {
  return {
    success: true,
    result: "valid",
    reason: "accepted_email",
    disposable: false,
    accept_all: false,
    role: false,
    free: false,
    safe_to_send: true,
    mx_record: "mail.example.com",
    ...overrides,
  }
}

describe("email verification provider configuration", () => {
  beforeEach(() => {
    vi.spyOn(console, "warn").mockImplementation(() => {})
  })

  afterEach(() => {
    if (originalKey === undefined) {
      delete process.env.EMAIL_VALIDATION_API_KEY
    } else {
      process.env.EMAIL_VALIDATION_API_KEY = originalKey
    }
    vi.unstubAllGlobals()
  })

  it("skips the provider and fails open when no API key is configured", async () => {
    delete process.env.EMAIL_VALIDATION_API_KEY
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)

    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "no_key",
    })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("treats a blank API key as missing", async () => {
    process.env.EMAIL_VALIDATION_API_KEY = "   "
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)

    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "no_key",
    })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("calls the QuickEmailVerification endpoint with the expected params", async () => {
    process.env.EMAIL_VALIDATION_API_KEY = TEST_KEY
    const fetchMock = vi
      .fn()
      .mockResolvedValue(makeProviderResponse(validPayload()))
    vi.stubGlobal("fetch", fetchMock)

    await verifyEmailDeliverability(TEST_EMAIL)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as [URL, RequestInit]
    expect(url).toBeInstanceOf(URL)
    expect(url.origin).toBe("https://api.quickemailverification.com")
    expect(url.pathname).toBe("/v1/verify")
    expect(url.searchParams.get("email")).toBe(TEST_EMAIL)
    expect(url.searchParams.get("apikey")).toBe(TEST_KEY)
    expect(url.href).not.toContain("zerobounce")
    expect(init.method).toBe("GET")
    expect(init.cache).toBe("no-store")
    expect(init.headers).toEqual({ Accept: "application/json" })
    expect(init.signal).toBeInstanceOf(AbortSignal)
  })
})

describe("email verification provider outcomes", () => {
  beforeEach(() => {
    process.env.EMAIL_VALIDATION_API_KEY = TEST_KEY
    vi.spyOn(console, "warn").mockImplementation(() => {})
  })

  afterEach(() => {
    if (originalKey === undefined) {
      delete process.env.EMAIL_VALIDATION_API_KEY
    } else {
      process.env.EMAIL_VALIDATION_API_KEY = originalKey
    }
    vi.unstubAllGlobals()
  })

  function stubProvider(body: unknown, options?: { ok?: boolean; status?: number }) {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(makeProviderResponse(body, options))
    vi.stubGlobal("fetch", fetchMock)
    return fetchMock
  }

  it("accepts a valid deliverable mailbox", async () => {
    stubProvider(validPayload())
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_valid",
    })
  })

  it("rejects an invalid mailbox with the invalid reason", async () => {
    stubProvider(validPayload({ result: "invalid", reason: "invalid_email" }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "invalid",
    })
  })

  it("maps invalid results without MX to no_mx", async () => {
    stubProvider(
      validPayload({
        result: "invalid",
        reason: "no_mx_record",
        mx_record: "",
      })
    )
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "no_mx",
    })

    // No reason code and no MX record also means no_mx.
    stubProvider(validPayload({ result: "invalid", reason: "", mx_record: "" }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "no_mx",
    })
  })

  it("maps invalid results with an MX record to invalid", async () => {
    stubProvider(
      validPayload({
        result: "invalid",
        reason: "",
        mx_record: "mail.example.com",
      })
    )
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "invalid",
    })
  })

  it("rejects hard-invalid reasons even when result is valid or unknown", async () => {
    for (const reason of [
      "invalid_email",
      "invalid_domain",
      "rejected_email",
      "exceeded_storage",
    ]) {
      stubProvider(validPayload({ result: "valid", reason }))
      await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
        deliverable: false,
        reason: "invalid",
      })

      stubProvider(validPayload({ result: "unknown", reason }))
      await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
        deliverable: false,
        reason: "invalid",
      })
    }

    stubProvider(
      validPayload({
        result: "unknown",
        reason: "no_mx_record",
        mx_record: "",
      })
    )
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "no_mx",
    })
  })

  it("rejects disposable addresses", async () => {
    stubProvider(validPayload({ disposable: true }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "disposable",
    })

    stubProvider(validPayload({ disposable: "true" }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "disposable",
    })
  })

  it("rejects valid results flagged with safe_to_send false as unsafe", async () => {
    stubProvider(validPayload({ safe_to_send: false }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "unsafe",
    })

    stubProvider(validPayload({ safe_to_send: "false" }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "unsafe",
    })
  })

  it("allows accept_all, role and free mailboxes conservatively", async () => {
    stubProvider(validPayload({ accept_all: true, safe_to_send: false }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_catch_all",
    })

    stubProvider(validPayload({ role: true, safe_to_send: false }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_role",
    })

    stubProvider(validPayload({ free: true, safe_to_send: false }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_free",
    })

    stubProvider(
      validPayload({
        accept_all: "true",
        role: "true",
        free: "true",
        safe_to_send: "false",
      })
    )
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_catch_all",
    })
  })

  it("fails open on transient invalid reasons instead of rejecting", async () => {
    for (const reason of [
      "timeout",
      "no_connect",
      "unavailable_smtp",
      "temporarily_blocked",
      "unexpected_error",
    ]) {
      stubProvider(
        validPayload({ result: "invalid", reason, mx_record: "" })
      )
      await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
        deliverable: true,
        reason: "provider_unknown",
      })

      stubProvider(
        validPayload({
          result: "invalid",
          reason,
          mx_record: "mail.example.com",
        })
      )
      await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
        deliverable: true,
        reason: "provider_unknown",
      })
    }
  })

  it("fails open on unrecognized invalid reasons", async () => {
    stubProvider(
      validPayload({ result: "invalid", reason: "new_provider_reason" })
    )
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unknown",
    })
  })

  it("rejects invalid results with hard invalid reasons", async () => {
    for (const reason of [
      "invalid_email",
      "invalid_domain",
      "rejected_email",
      "exceeded_storage",
    ]) {
      stubProvider(validPayload({ result: "invalid", reason }))
      await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
        deliverable: false,
        reason: "invalid",
      })
    }

    stubProvider(
      validPayload({ result: "invalid", reason: "no_mx_record", mx_record: "" })
    )
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "no_mx",
    })
  })

  it("maps string-valued QuickEmailVerification payload fields", async () => {
    // Mirrors the provider's documented response shape (flags as strings).
    stubProvider({
      result: "invalid",
      reason: "rejected_email",
      disposable: "false",
      accept_all: "false",
      role: "false",
      free: "false",
      email: TEST_EMAIL,
      user: "person",
      domain: "example.com",
      mx_record: "us2.mx1.mailhostbox.com",
      mx_domain: "mailhostbox.com",
      safe_to_send: "false",
      did_you_mean: "",
      success: "true",
      message: "",
    })
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: false,
      reason: "invalid",
    })
  })

  it("allows unknown results conservatively", async () => {
    stubProvider(validPayload({ result: "unknown", reason: "timeout" }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unknown",
    })
  })

  it("treats success=false and malformed payloads as provider_unavailable", async () => {
    stubProvider({ success: false, result: "valid" })
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unavailable",
    })

    stubProvider({ success: "false", result: "valid" })
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unavailable",
    })

    stubProvider({ success: true, result: 123 })
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unavailable",
    })

    stubProvider(["not", "an", "object"])
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unavailable",
    })

    stubProvider(null)
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unavailable",
    })
  })

  it("treats an unrecognized result value as provider_unavailable", async () => {
    stubProvider(validPayload({ result: "pending" }))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unavailable",
    })
  })

  it("fails open on HTTP errors without leaking the email or API key", async () => {
    for (const status of [400, 401, 402, 429, 500, 503]) {
      stubProvider({ error: "nope" }, { ok: false, status })
      const result = await verifyEmailDeliverability(TEST_EMAIL)
      expect(result).toEqual({
        deliverable: true,
        reason: "provider_unavailable",
      })
      expect(Object.keys(result).sort()).toEqual(["deliverable", "reason"])
    }
    const logged = vi.mocked(console.warn).mock.calls.flat().join(" ")
    expect(logged).toContain("500")
    expect(logged).not.toContain(TEST_KEY)
    expect(logged).not.toContain(TEST_EMAIL)
  })

  it("fails open on non-JSON responses", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => {
        throw new SyntaxError("Unexpected token < in JSON")
      },
    } as unknown as Response)
    vi.stubGlobal("fetch", fetchMock)

    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unavailable",
    })
    const logged = vi.mocked(console.warn).mock.calls.flat().join(" ")
    expect(logged).toContain("non-JSON")
    expect(logged).not.toContain(TEST_KEY)
    expect(logged).not.toContain(TEST_EMAIL)
  })

  it("fails open on network and timeout errors without leaking secrets", async () => {
    const networkError = new TypeError("fetch failed")
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(networkError))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unavailable",
    })

    const timeoutError = new Error("The operation timed out")
    timeoutError.name = "TimeoutError"
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(timeoutError))
    await expect(verifyEmailDeliverability(TEST_EMAIL)).resolves.toEqual({
      deliverable: true,
      reason: "provider_unavailable",
    })

    const logged = vi.mocked(console.warn).mock.calls.flat().join(" ")
    expect(logged).toContain("TypeError")
    expect(logged).toContain("TimeoutError")
    expect(logged).not.toContain(TEST_KEY)
    expect(logged).not.toContain(TEST_EMAIL)
  })
})
