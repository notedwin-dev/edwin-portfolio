import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

const mocks = vi.hoisted(() => ({
  headersMock: vi.fn(),
  afterMock: vi.fn(),
  resolveMxMock: vi.fn(),
  sendMailMock: vi.fn(),
  createTransportMock: vi.fn(),
}))

vi.mock("next/headers", () => ({
  headers: mocks.headersMock,
}))

vi.mock("next/server", () => ({
  after: mocks.afterMock,
}))

vi.mock("dns", () => ({
  promises: {
    resolveMx: mocks.resolveMxMock,
  },
}))

vi.mock("nodemailer", () => ({
  default: {
    createTransport: mocks.createTransportMock,
  },
  createTransport: mocks.createTransportMock,
}))

const MANAGED_ENV_KEYS = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "TURNSTILE_SECRET_KEY",
  "EMAIL_VALIDATION_API_KEY",
  "GEMINI_API_KEY",
  "GEMINI_DECISION_MODEL",
  "CONTACT_AI_DAILY_LIMIT",
] as const

const originalEnv: Record<string, string | undefined> = {}

const VALID_FIELDS = {
  name: "Alex Visitor",
  email: "sender@example.com",
  subject: "Project inquiry",
  message: "Hi Edwin, I'd like to discuss a web app project with you.",
  "cf-turnstile-response": "valid-token",
  website_url: "",
}

function resetEnv(overrides: Record<string, string> = {}) {
  for (const key of MANAGED_ENV_KEYS) {
    delete process.env[key]
  }
  process.env.SMTP_USER = "owner@example.test"
  process.env.SMTP_PASS = "smtp-secret-pass"
  process.env.TURNSTILE_SECRET_KEY = "turnstile-secret-key"
  for (const [key, value] of Object.entries(overrides)) {
    process.env[key] = value
  }
}

function createFormData(
  overrides: Partial<typeof VALID_FIELDS> = {}
): FormData {
  const formData = new FormData()
  for (const [key, value] of Object.entries({
    ...VALID_FIELDS,
    ...overrides,
  })) {
    formData.set(key, value)
  }
  return formData
}

function jsonResponse(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as unknown as Response
}

function validQevPayload(): Record<string, unknown> {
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
  }
}

function genuineAiPayload(): Record<string, unknown> {
  return {
    answers: {
      message_category: {
        type: "choice",
        choice: "genuine_inquiry",
        probabilities: {
          spam: 0,
          marketing_outreach: 0,
          sales_outreach: 0,
          phishing: 0,
          genuine_inquiry: 1,
          other: 0,
        },
      },
      classifier_manipulation: {
        type: "noul",
        noul: 0,
      },
    },
  }
}

function urlOf(input: string | URL | Request): string {
  if (typeof input === "string") return input
  if (input instanceof URL) return input.href
  return input.url
}

type FetchOptions = {
  turnstileSuccess?: boolean | ((token: string) => boolean)
  turnstileErrorCodes?: string[]
  rejectTurnstile?: Error
  qevBody?: Record<string, unknown>
  geminiBody?: unknown
}

function installFetch(options: FetchOptions = {}) {
  const calls: string[] = []
  const fetchMock = vi.fn(
    async (input: string | URL | Request, init?: RequestInit) => {
      const url = urlOf(input)
      calls.push(url)

      if (url.includes("challenges.cloudflare.com/turnstile")) {
        if (options.rejectTurnstile) {
          throw options.rejectTurnstile
        }
        const body = init?.body
        const token =
          body instanceof FormData ? String(body.get("response") ?? "") : ""
        const success =
          typeof options.turnstileSuccess === "function"
            ? options.turnstileSuccess(token)
            : options.turnstileSuccess ?? true
        return jsonResponse(
          success
            ? { success: true }
            : {
                success: false,
                "error-codes": options.turnstileErrorCodes ?? [
                  "invalid-input-response",
                ],
              }
        )
      }

      if (url.includes("api.quickemailverification.com")) {
        return jsonResponse(options.qevBody ?? validQevPayload())
      }

      if (url.includes("generativelanguage.googleapis.com")) {
        return jsonResponse(options.geminiBody ?? genuineAiPayload())
      }

      throw new Error(`Unexpected fetch URL in test: ${url}`)
    }
  )
  vi.stubGlobal("fetch", fetchMock)
  return { fetchMock, calls }
}

async function loadActions() {
  vi.resetModules()
  return import("@/app/actions")
}

function setClientHeaders(ip: string, extra: Record<string, string> = {}) {
  mocks.headersMock.mockResolvedValue(
    new Headers({
      "x-vercel-forwarded-for": ip,
      ...extra,
    })
  )
}

const SENSITIVE_EMAIL = "private.sender@example.com"
const SENSITIVE_SUBJECT = "Private subject line"
const SENSITIVE_MESSAGE = "CONFIDENTIAL_MESSAGE_BODY_123"
const SENSITIVE_SECRET = "smtp-password-secret-xyz"

function makeSensitiveSmtpError(): Error {
  const error = new Error(
    `550 5.1.1 <${SENSITIVE_EMAIL}> rejected: ${SENSITIVE_SUBJECT} / ${SENSITIVE_MESSAGE} auth=${SENSITIVE_SECRET}`
  ) as Error & { responseCode?: number; response?: string }
  error.responseCode = 550
  error.response = `550 5.1.1 <${SENSITIVE_EMAIL}> ${SENSITIVE_MESSAGE}`
  return error
}

function serializeLogArgs(args: unknown[]): string {
  const serialize = (value: unknown): string => {
    if (value instanceof Error) {
      return `${value.name}: ${value.message} ${JSON.stringify(value)}`
    }
    if (typeof value === "string") return value
    if (typeof value === "number" || typeof value === "boolean") {
      return String(value)
    }
    try {
      return (
        JSON.stringify(value, (_key, nested: unknown) =>
          nested instanceof Error
            ? `${nested.name}: ${nested.message}`
            : nested
        ) ?? String(value)
      )
    } catch {
      return String(value)
    }
  }
  return args.map(serialize).join(" ")
}

function getErrorLogText(): string {
  return vi
    .mocked(console.error)
    .mock.calls.map((args) => serializeLogArgs(args))
    .join("\n")
}

function expectNoSensitiveLogContent(logText: string) {
  expect(logText).not.toContain(SENSITIVE_EMAIL)
  expect(logText).not.toContain(SENSITIVE_SUBJECT)
  expect(logText).not.toContain(SENSITIVE_MESSAGE)
  expect(logText).not.toContain(SENSITIVE_SECRET)
}

beforeAll(() => {
  for (const key of MANAGED_ENV_KEYS) {
    originalEnv[key] = process.env[key]
  }
})

afterAll(() => {
  for (const key of MANAGED_ENV_KEYS) {
    if (originalEnv[key] === undefined) {
      delete process.env[key]
    } else {
      process.env[key] = originalEnv[key]
    }
  }
})

beforeEach(() => {
  resetEnv()
  vi.spyOn(console, "warn").mockImplementation(() => {})
  vi.spyOn(console, "error").mockImplementation(() => {})
  vi.stubGlobal("fetch", vi.fn())
  setClientHeaders("203.0.113.10")
  mocks.headersMock.mockClear()
  mocks.afterMock.mockReset()
  mocks.resolveMxMock.mockReset()
  mocks.resolveMxMock.mockResolvedValue([
    { exchange: "mail.example.com", priority: 10 },
  ])
  mocks.sendMailMock.mockReset()
  mocks.sendMailMock.mockResolvedValue({ accepted: ["hi@notedwin.dev"] })
  mocks.createTransportMock.mockReset()
  mocks.createTransportMock.mockReturnValue({
    sendMail: mocks.sendMailMock,
  })
})

describe("contact form security ordering", () => {
  it("runs Turnstile before DNS, QEV, Gemini, and SMTP for a valid submission", async () => {
    resetEnv({
      EMAIL_VALIDATION_API_KEY: "qev-test-key",
      GEMINI_API_KEY: "gemini-test-key",
    })
    const order: string[] = []
    const fetchMock = vi.fn(
      async (input: string | URL | Request) => {
        const url = urlOf(input)
        if (url.includes("challenges.cloudflare.com/turnstile")) {
          order.push("turnstile")
          return jsonResponse({ success: true })
        }
        if (url.includes("api.quickemailverification.com")) {
          order.push("qev")
          return jsonResponse(validQevPayload())
        }
        if (url.includes("generativelanguage.googleapis.com")) {
          order.push("gemini")
          return jsonResponse(genuineAiPayload())
        }
        throw new Error(`Unexpected fetch URL in test: ${url}`)
      }
    )
    vi.stubGlobal("fetch", fetchMock)
    mocks.resolveMxMock.mockImplementation(async (domain: string) => {
      order.push(`dns:${domain}`)
      return [{ exchange: "mail.example.com", priority: 10 }]
    })
    mocks.sendMailMock.mockImplementation(async () => {
      order.push("smtp")
      return { accepted: ["hi@notedwin.dev"] }
    })
    mocks.afterMock.mockImplementation(() => {
      order.push("after")
    })

    const actions = await loadActions()
    const result = await actions.submitContactForm(null, createFormData())

    expect(result.success).toBe(true)
    expect(order).toEqual([
      "turnstile",
      "dns:example.com",
      "qev",
      "gemini",
      "smtp",
      "after",
    ])
    expect(fetchMock).toHaveBeenCalledTimes(3)
    expect(mocks.sendMailMock).toHaveBeenCalledTimes(1)
    expect(mocks.afterMock).toHaveBeenCalledTimes(1)
    expect(mocks.afterMock).toHaveBeenCalledWith(expect.any(Function))
  })

  it("makes no external calls for missing-token requests and rate-limits them per IP", async () => {
    resetEnv({
      EMAIL_VALIDATION_API_KEY: "qev-test-key",
      GEMINI_API_KEY: "gemini-test-key",
    })
    const { fetchMock } = installFetch()
    const actions = await loadActions()

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const result = await actions.submitContactForm(
        null,
        createFormData({ "cf-turnstile-response": "" })
      )
      expect(result).toEqual({
        success: false,
        message: "Please complete the captcha verification.",
      })
    }

    expect(fetchMock).not.toHaveBeenCalled()
    expect(mocks.resolveMxMock).not.toHaveBeenCalled()
    expect(mocks.sendMailMock).not.toHaveBeenCalled()
    expect(mocks.afterMock).not.toHaveBeenCalled()

    const limited = await actions.submitContactForm(
      null,
      createFormData({ "cf-turnstile-response": "" })
    )
    expect(limited.success).toBe(false)
    expect(limited.message).toContain("several messages recently")
    expect(fetchMock).not.toHaveBeenCalled()
    expect(mocks.resolveMxMock).not.toHaveBeenCalled()
  })

  it("rejects local heuristic spam before Turnstile and external checks", async () => {
    resetEnv({
      EMAIL_VALIDATION_API_KEY: "qev-test-key",
      GEMINI_API_KEY: "gemini-test-key",
    })
    const { fetchMock } = installFetch()
    const actions = await loadActions()

    const result = await actions.submitContactForm(
      null,
      createFormData({
        subject: "Boost your website traffic",
        message:
          "We run an SEO agency and can help you rank on Google with guaranteed first page results.",
        "cf-turnstile-response": "valid-token",
      })
    )

    expect(result.success).toBe(false)
    expect(result.message).toContain("Use this form for project work")
    expect(fetchMock).not.toHaveBeenCalled()
    expect(mocks.resolveMxMock).not.toHaveBeenCalled()
    expect(mocks.sendMailMock).not.toHaveBeenCalled()
  })

  it("rejects bogus tokens without calling DNS/QEV/Gemini or consuming the AI budget", async () => {
    resetEnv({
      EMAIL_VALIDATION_API_KEY: "qev-test-key",
      GEMINI_API_KEY: "gemini-test-key",
      CONTACT_AI_DAILY_LIMIT: "1",
    })
    const { calls } = installFetch({
      turnstileSuccess: (token) => token === "valid-token",
    })
    const actions = await loadActions()

    const bogus = await actions.submitContactForm(
      null,
      createFormData({ "cf-turnstile-response": "bogus-token" })
    )
    expect(bogus.success).toBe(false)
    expect(bogus.message).toContain("Invalid captcha")
    expect(calls).toHaveLength(1)
    expect(calls[0]).toContain("challenges.cloudflare.com/turnstile")
    expect(mocks.resolveMxMock).not.toHaveBeenCalled()
    expect(mocks.sendMailMock).not.toHaveBeenCalled()
    expect(mocks.afterMock).not.toHaveBeenCalled()

    setClientHeaders("203.0.113.11")
    const valid = await actions.submitContactForm(
      null,
      createFormData({ "cf-turnstile-response": "valid-token" })
    )
    expect(valid.success).toBe(true)
    expect(mocks.resolveMxMock).toHaveBeenCalledTimes(1)
    expect(
      calls.filter((url) => url.includes("api.quickemailverification.com"))
    ).toHaveLength(1)
    expect(
      calls.filter((url) =>
        url.includes("generativelanguage.googleapis.com")
      )
    ).toHaveLength(1)
    expect(mocks.sendMailMock).toHaveBeenCalledTimes(1)
  })

  it("does not let bogus-token attempts exhaust the verified global quota", async () => {
    const { calls } = installFetch({
      turnstileSuccess: (token) => token === "valid-token",
    })
    const actions = await loadActions()

    for (let ipIndex = 0; ipIndex < 13; ipIndex += 1) {
      setClientHeaders(`203.0.113.${ipIndex + 1}`)
      for (let attempt = 0; attempt < 5; attempt += 1) {
        const result = await actions.submitContactForm(
          null,
          createFormData({
            "cf-turnstile-response": `bogus-${ipIndex}-${attempt}`,
          })
        )
        expect(result.success).toBe(false)
      }
    }

    expect(calls).toHaveLength(65)
    expect(
      calls.every((url) => url.includes("challenges.cloudflare.com/turnstile"))
    ).toBe(true)
    expect(mocks.resolveMxMock).not.toHaveBeenCalled()
    expect(mocks.sendMailMock).not.toHaveBeenCalled()

    setClientHeaders("198.51.100.1")
    const valid = await actions.submitContactForm(
      null,
      createFormData({ "cf-turnstile-response": "valid-token" })
    )
    expect(valid.success).toBe(true)
    expect(mocks.resolveMxMock).toHaveBeenCalledTimes(1)
    expect(mocks.sendMailMock).toHaveBeenCalledTimes(1)
    expect(mocks.afterMock).toHaveBeenCalledTimes(1)
  })

  it("returns Turnstile failure messages without running paid checks or sending email", async () => {
    resetEnv({
      EMAIL_VALIDATION_API_KEY: "qev-test-key",
      GEMINI_API_KEY: "gemini-test-key",
    })
    const { calls } = installFetch({
      turnstileSuccess: false,
      turnstileErrorCodes: ["timeout-or-duplicate"],
    })
    const actions = await loadActions()

    const result = await actions.submitContactForm(
      null,
      createFormData({ "cf-turnstile-response": "spent-token" })
    )
    expect(result.success).toBe(false)
    expect(result.message).toContain("expired or already used")
    expect(calls).toHaveLength(1)
    expect(mocks.resolveMxMock).not.toHaveBeenCalled()
    expect(mocks.sendMailMock).not.toHaveBeenCalled()
    expect(mocks.afterMock).not.toHaveBeenCalled()
  })

  it("returns a timeout failure when Turnstile cannot be reached and runs no paid checks", async () => {
    resetEnv({
      EMAIL_VALIDATION_API_KEY: "qev-test-key",
      GEMINI_API_KEY: "gemini-test-key",
    })
    const timeoutError = new Error("The operation timed out")
    timeoutError.name = "TimeoutError"
    const { calls } = installFetch({ rejectTurnstile: timeoutError })
    const actions = await loadActions()

    const result = await actions.submitContactForm(null, createFormData())
    expect(result).toEqual({
      success: false,
      message: "Verification timed out. Please try again.",
    })
    expect(calls).toHaveLength(1)
    expect(mocks.resolveMxMock).not.toHaveBeenCalled()
    expect(mocks.sendMailMock).not.toHaveBeenCalled()
  })

  it("enforces the per-IP attempt limit and prefers the Vercel platform IP header", async () => {
    const { calls } = installFetch()
    const actions = await loadActions()

    for (let attempt = 0; attempt < 5; attempt += 1) {
      // Spoofed x-forwarded-for values change every time; the trusted
      // x-vercel-forwarded-for header stays the same.
      setClientHeaders("203.0.113.50", {
        "x-forwarded-for": `10.0.0.${attempt + 1}`,
      })
      const result = await actions.submitContactForm(
        null,
        createFormData({
          "cf-turnstile-response": `token-${attempt}`,
        })
      )
      expect(result.success).toBe(true)
    }

    const callsAfterFive = calls.length
    setClientHeaders("203.0.113.50", { "x-forwarded-for": "10.0.0.99" })
    const limited = await actions.submitContactForm(
      null,
      createFormData({ "cf-turnstile-response": "token-6" })
    )
    expect(limited.success).toBe(false)
    expect(limited.message).toContain("several messages recently")
    expect(calls.length).toBe(callsAfterFive)
    expect(mocks.resolveMxMock).toHaveBeenCalledTimes(5)

    setClientHeaders("203.0.113.51")
    const otherIp = await actions.submitContactForm(
      null,
      createFormData({ "cf-turnstile-response": "token-7" })
    )
    expect(otherIp.success).toBe(true)
  })

  it("enforces the global verified submission cap", async () => {
    const { calls } = installFetch()
    const actions = await loadActions()

    for (let index = 0; index < 60; index += 1) {
      setClientHeaders(`198.51.100.${index + 1}`)
      const result = await actions.submitContactForm(
        null,
        createFormData({ "cf-turnstile-response": `token-${index}` })
      )
      expect(result.success).toBe(true)
    }

    const callsBeforeLimit = calls.length
    setClientHeaders("198.51.100.200")
    const limited = await actions.submitContactForm(
      null,
      createFormData({ "cf-turnstile-response": "token-60" })
    )
    expect(limited.success).toBe(false)
    expect(limited.message).toContain("several messages recently")
    expect(calls.length).toBe(callsBeforeLimit)
    expect(mocks.sendMailMock).toHaveBeenCalledTimes(60)
  })
})

describe("contact form safe error logging", () => {
  it("does not log raw SMTP errors containing recipient, subject, message, or secrets", async () => {
    installFetch()
    mocks.sendMailMock.mockRejectedValue(makeSensitiveSmtpError())
    const actions = await loadActions()

    const result = await actions.submitContactForm(
      null,
      createFormData({
        email: SENSITIVE_EMAIL,
        subject: SENSITIVE_SUBJECT,
        message: `Hello Edwin, ${SENSITIVE_MESSAGE} please get back to me.`,
      })
    )

    expect(result.success).toBe(false)
    const logText = getErrorLogText()
    expect(logText).toContain("Email sending failed")
    expect(logText).toContain("Failed to send email")
    expect(logText).toContain("Error")
    expect(logText).toContain("550")
    expectNoSensitiveLogContent(logText)
    expect(result.message).not.toContain(SENSITIVE_EMAIL)
    expect(result.message).not.toContain(SENSITIVE_MESSAGE)
  })

  it("does not log sensitive errors from the scheduled confirmation email", async () => {
    installFetch()
    let scheduledTask: (() => Promise<void>) | undefined
    mocks.afterMock.mockImplementation((task: () => Promise<void>) => {
      scheduledTask = task
    })
    mocks.sendMailMock
      .mockResolvedValueOnce({ accepted: ["hi@notedwin.dev"] })
      .mockRejectedValueOnce(makeSensitiveSmtpError())
    const actions = await loadActions()

    const result = await actions.submitContactForm(
      null,
      createFormData({
        email: SENSITIVE_EMAIL,
        subject: SENSITIVE_SUBJECT,
        message: `Hello Edwin, ${SENSITIVE_MESSAGE} please get back to me.`,
      })
    )

    expect(result.success).toBe(true)
    expect(mocks.afterMock).toHaveBeenCalledTimes(1)
    expect(scheduledTask).toBeTypeOf("function")
    await scheduledTask?.()

    const logText = getErrorLogText()
    expect(logText).toContain("Error sending confirmation email")
    expectNoSensitiveLogContent(logText)
  })

  it("logs only safe metadata when scheduling fails and the fallback confirmation fails", async () => {
    installFetch()
    const schedulingError = new Error(
      `after failed for ${SENSITIVE_EMAIL}: ${SENSITIVE_MESSAGE} ${SENSITIVE_SECRET}`
    )
    schedulingError.name = "SchedulingError"
    mocks.afterMock.mockImplementation(() => {
      throw schedulingError
    })
    mocks.sendMailMock
      .mockResolvedValueOnce({ accepted: ["hi@notedwin.dev"] })
      .mockRejectedValueOnce(makeSensitiveSmtpError())
    const actions = await loadActions()

    const result = await actions.submitContactForm(
      null,
      createFormData({
        email: SENSITIVE_EMAIL,
        subject: SENSITIVE_SUBJECT,
        message: `Hello Edwin, ${SENSITIVE_MESSAGE} please get back to me.`,
      })
    )

    expect(result.success).toBe(true)
    await new Promise((resolve) => setTimeout(resolve, 0))

    const logText = getErrorLogText()
    expect(logText).toContain("Scheduling confirmation email failed")
    expect(logText).toContain("SchedulingError")
    expect(logText).toContain("Error sending confirmation email")
    expectNoSensitiveLogContent(logText)
  })

  it("does not log raw Turnstile error messages", async () => {
    const turnstileError = new Error(
      `turnstile failed ${SENSITIVE_EMAIL} ${SENSITIVE_SECRET} ${SENSITIVE_MESSAGE}`
    )
    turnstileError.name = "TypeError"
    installFetch({ rejectTurnstile: turnstileError })
    const actions = await loadActions()

    const result = await actions.submitContactForm(
      null,
      createFormData({
        email: SENSITIVE_EMAIL,
        subject: SENSITIVE_SUBJECT,
        message: `Hello Edwin, ${SENSITIVE_MESSAGE} please get back to me.`,
      })
    )

    expect(result).toEqual({
      success: false,
      message: "Verification service unavailable",
    })
    const logText = getErrorLogText()
    expect(logText).toContain("Turnstile verification error")
    expect(logText).toContain("TypeError")
    expectNoSensitiveLogContent(logText)
  })
})
