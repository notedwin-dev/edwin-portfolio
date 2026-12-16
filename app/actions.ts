"use server"

import nodemailer from "nodemailer"
import { headers } from "next/headers"
import { after } from "next/server"
import { promises as dns } from "dns"

export type ContactFormState = {
  success: boolean
  message: string
}

const OWNER_EMAIL = "hi@notedwin.dev"
const OWNER_FROM_NAME = "Portfolio Contact Form"
const AUTO_REPLY_FROM_NAME = "Edwin Ng"

const LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
} as const

const EMAIL_PATTERN =
  /^[A-Za-z0-9.!#$%'*+/=^_`{|}~-]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/

// Control characters (including CR/LF) are never allowed in single-line,
// header-like fields. Message content may contain normal line breaks/tabs.
const CONTROL_CHARS_SINGLE_LINE = /[\u0000-\u001F\u007F\u2028\u2029]/
const CONTROL_CHARS_MESSAGE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u2028\u2029]/

type SmtpConfig = {
  host: string
  port: number
  secure: boolean
  auth: { user: string; pass: string }
}

const getSmtpConfig = (): SmtpConfig | null => {
  const host = process.env.SMTP_HOST || "smtp.gmail.com"
  const portRaw = process.env.SMTP_PORT || "587"
  const parsedPort = Number.parseInt(portRaw, 10)
  const port =
    Number.isFinite(parsedPort) && parsedPort > 0 && parsedPort < 65536
      ? parsedPort
      : 587
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!user || !pass) {
    return null
  }

  return {
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  }
}

const createTransporter = (config: SmtpConfig) => {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.auth,
  })
}

const escapeHtml = (value: string): string =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char] as string
  )

const escapeMultilineHtml = (value: string): string =>
  escapeHtml(value.replace(/\r\n|\r/g, "\n")).replace(/\n/g, "<br>")

const sendOwnerNotification = async (
  config: SmtpConfig,
  name: string,
  email: string,
  subject: string,
  message: string
): Promise<{ success: true } | { success: false; error: string }> => {
  try {
    const transporter = createTransporter(config)

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeSubject = escapeHtml(subject)
    const safeMessage = escapeMultilineHtml(message)

    const mailOptions = {
      // Fixed display name prevents header injection via the submitted name.
      from: `"${OWNER_FROM_NAME}" <${config.auth.user}>`,
      to: OWNER_EMAIL,
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
          </div>
          <div style="background-color: #ffffff; padding: 20px; border: 1px solid #dee2e6; border-radius: 5px;">
            <h3 style="color: #333; margin-top: 0;">Message:</h3>
            <p style="line-height: 1.6; color: #555;">${safeMessage}</p>
          </div>
          <div style="margin-top: 20px; padding: 10px; background-color: #e9ecef; border-radius: 5px; font-size: 12px; color: #6c757d;">
            <p>This email was sent from your portfolio contact form.</p>
          </div>
        </div>
      `,
    }

    await transporter.sendMail(mailOptions)
    return { success: true }
  } catch (error) {
    console.error("Email sending failed:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

const forwardConfirmationEmail = async (
  config: SmtpConfig,
  name: string,
  email: string,
  { subject, message }: { subject: string; message: string }
): Promise<void> => {
  try {
    const transporter = createTransporter(config)

    const safeName = escapeHtml(name)
    const safeSubject = escapeHtml(subject)
    const safeMessage = escapeMultilineHtml(message)

    const mailOptions = {
      from: `"${AUTO_REPLY_FROM_NAME}" <${config.auth.user}>`,
      to: email,
      replyTo: OWNER_EMAIL,
      subject: "Thank you for reaching out!",
      text: [
        `Hi ${name},`,
        "",
        "Thank you for contacting me through my portfolio website. I appreciate you taking the time to reach out.",
        "",
        "I have received your message and will get back to you as soon as possible. In the meantime, feel free to explore my projects and skills on my website.",
        "",
        "You sent me:",
        `Subject: ${subject}`,
        message,
        "",
        "Best regards,",
        "Edwin Ng",
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
            Thank You for Reaching Out!
          </h2>
          <div style="background-color: #ffffff; padding: 20px; border: 1px solid #dee2e6; border-radius: 5px;">
            <h3 style="color: #333; margin-top: 0;">You sent me:</h3>
            <p style="color: #555;"><strong>Subject:</strong> ${safeSubject}</p>
            <p style="line-height: 1.6; color: #555;">${safeMessage}</p>
          </div>
          <br/>
          <p>Hi ${safeName},</p>
          <p>Thank you for contacting me through my portfolio website. I appreciate you taking the time to reach out.</p>
          <p>I have received your message and will get back to you as soon as possible. In the meantime, feel free to explore my projects and skills on my website.</p>
          <p>Best regards,<br/>Edwin Ng</p>
          <div style="margin-top: 20px; padding: 10px; background-color: #e9ecef; border-radius: 5px; font-size: 12px; color: #6c757d;">
            <p>This is an automated confirmation email for your contact form submission on <a href="https://notedwin.dev">my portfolio website</a>.</p>
          </div>
        </div>
      `,
    }

    await transporter.sendMail(mailOptions)
  } catch (error) {
    console.error("Error sending confirmation email:", error)
  }
}

async function verifyTurnstileToken(
  token: string,
  remoteip?: string
): Promise<{ success: boolean; message?: string }> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY
  if (!secretKey) {
    console.error("TURNSTILE_SECRET_KEY is not set")
    return { success: false, message: "Server configuration error" }
  }

  const formData = new FormData()
  formData.append("secret", secretKey)
  formData.append("response", token)
  if (remoteip) {
    formData.append("remoteip", remoteip)
  }

  try {
    const result = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        body: formData,
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      }
    )

    const outcome = await result.json()
    if (outcome.success) {
      return { success: true }
    }

    console.error("Turnstile verification failed:", outcome["error-codes"])
    const errorCode = outcome["error-codes"]?.[0]
    let message = "Invalid captcha. Please try again."
    if (errorCode === "timeout-or-duplicate") {
      message = "Captcha expired or already used. Please refresh and try again."
    }
    return { success: false, message }
  } catch (error) {
    if (
      error instanceof Error &&
      (error.name === "AbortError" || error.name === "TimeoutError")
    ) {
      return {
        success: false,
        message: "Verification timed out. Please try again.",
      }
    }
    console.error("Turnstile verification error:", error)
    return { success: false, message: "Verification service unavailable" }
  }
}

// Spam scoring: clear cold-outreach / bot pitches block on their own, while
// individual domain words ("seo", "marketing", "crypto", ...) only contribute
// a small score so genuine portfolio inquiries mentioning those topics pass.
const SPAM_PATTERNS: Array<{ pattern: RegExp; weight: number }> = [
  // High-confidence spam / cold-outreach phrases
  { pattern: /\bbuy now\b/, weight: 3 },
  { pattern: /\b(?:increase|boost|drive more) (?:your )?(?:website )?traffic\b/, weight: 3 },
  { pattern: /\bguaranteed (?:traffic|rankings?|leads|results)\b/, weight: 3 },
  { pattern: /\b(?:rank|ranking|first page) (?:on|in) google\b/, weight: 3 },
  { pattern: /\bfirst page of google\b/, weight: 3 },
  { pattern: /\b(?:seo|digital marketing|marketing) (?:services|agency|company|package|packages)\b/, weight: 3 },
  { pattern: /\b(?:lead generation|guest post|guest posting|backlinks?|link building)\b/, weight: 3 },
  { pattern: /\b(?:we|our (?:agency|team|company)) (?:can |will )?(?:help|offer|provide|deliver|specialize)\b[^.!?\n]{0,80}\b(?:seo|marketing|traffic|leads|ranking|rankings|google|growth|website|app|design|development)\b/, weight: 3 },
  { pattern: /\bour (?:agency|company|team) (?:offers?|provides?|specializes?)\b/, weight: 3 },
  { pattern: /\b(?:limited time offer|act now|risk[- ]free|no obligation|claim your (?:free|spot|offer))\b/, weight: 3 },
  { pattern: /\b(?:work from home|passive income|earn money|make money (?:fast|online|from home)|get rich|millionaire)\b/, weight: 3 },
  { pattern: /\b(?:weight loss|viagra|casino|lottery|forex)\b/, weight: 3 },
  { pattern: /\b(?:bitcoin|cryptocurrency|crypto) (?:investment|trading|signals|platform|opportunity)\b/, weight: 3 },
  { pattern: /\binvestment opportunity\b/, weight: 3 },
  { pattern: /\b(?:you(?:'ve| have)? won|congratulations you)\b/, weight: 3 },
  { pattern: /\b(?:cold email|email marketing campaign|mass email|bulk email)\b/, weight: 3 },
  // Lower-weight topic/context terms that only trigger when combined
  { pattern: /\b(?:seo|marketing|promotion|crypto|trading|investment|investor|wealth|rich)\b/, weight: 1 },
]
const SPAM_SCORE_THRESHOLD = 3

function isSpam(subject: string, message: string): boolean {
  const content = `${subject}\n${message}`.toLowerCase()

  let score = 0
  for (const { pattern, weight } of SPAM_PATTERNS) {
    if (pattern.test(content)) {
      score += weight
      if (score >= SPAM_SCORE_THRESHOLD) return true
    }
  }

  // Excessive links are a strong spam signal.
  const linkCount = (content.match(/https?:\/\//g) || []).length
  if (linkCount > 2) {
    return true
  }

  return false
}

const MX_TIMEOUT_MS = 3_000

async function hasValidMXRecord(email: string): Promise<boolean> {
  const domain = email.split("@")[1]?.toLowerCase()
  if (!domain || domain.length > 253) return false
  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(domain)) {
    return false
  }

  let timeoutId: ReturnType<typeof setTimeout> | undefined
  try {
    const mx = await Promise.race([
      dns.resolveMx(domain),
      new Promise<never>((_, reject) => {
        timeoutId = setTimeout(
          () => reject(new Error("MX lookup timed out")),
          MX_TIMEOUT_MS
        )
      }),
    ])
    return Array.isArray(mx) && mx.length > 0
  } catch {
    return false
  } finally {
    if (timeoutId) clearTimeout(timeoutId)
  }
}

// Best-effort in-memory rate limiting.
// Limitation: this state lives in a single serverless instance's memory, so it
// is not shared across regions/cold starts and resets on redeploy. It raises
// the cost of casual abuse only; Turnstile remains the primary bot gate.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const MAX_SUBMISSIONS_PER_IP = 5
const MAX_SUBMISSIONS_GLOBAL = 60
const MAX_TRACKED_IPS = 1000

const submissionsByIp = new Map<string, number[]>()
let globalSubmissions: number[] = []

const pruneTimestamps = (timestamps: number[], now: number): number[] =>
  timestamps.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)

function isRateLimited(ip: string, now: number): boolean {
  const recentIp = pruneTimestamps(submissionsByIp.get(ip) ?? [], now)
  if (recentIp.length >= MAX_SUBMISSIONS_PER_IP) {
    submissionsByIp.set(ip, recentIp)
    return true
  }
  globalSubmissions = pruneTimestamps(globalSubmissions, now)
  return globalSubmissions.length >= MAX_SUBMISSIONS_GLOBAL
}

function recordSubmission(ip: string, now: number): void {
  const recentIp = pruneTimestamps(submissionsByIp.get(ip) ?? [], now)
  recentIp.push(now)
  submissionsByIp.set(ip, recentIp)
  globalSubmissions = pruneTimestamps(globalSubmissions, now)
  globalSubmissions.push(now)

  if (submissionsByIp.size > MAX_TRACKED_IPS) {
    for (const [key, timestamps] of submissionsByIp) {
      if (pruneTimestamps(timestamps, now).length === 0) {
        submissionsByIp.delete(key)
      }
    }
  }
}

function getClientIp(headersList: Headers): string | undefined {
  const forwarded = headersList.get("x-forwarded-for")
  const raw = (forwarded?.split(",")[0] ?? headersList.get("x-real-ip") ?? "").trim()
  if (!raw) return undefined
  // Accept a simple IPv4/IPv6 token only; reject junk before using it as a
  // rate-limit key or forwarding it to Turnstile.
  if (/^[0-9a-fA-F:.]{3,45}$/.test(raw)) {
    return raw.toLowerCase()
  }
  return undefined
}

function readField(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === "string" ? value : ""
}

const UNAVAILABLE_MESSAGE =
  "The contact form is temporarily unavailable. Please email hi@notedwin.dev directly."

export async function submitContactForm(
  _prevState: ContactFormState | null,
  formData: FormData
): Promise<ContactFormState> {
  const smtpConfig = getSmtpConfig()
  if (!smtpConfig || !process.env.TURNSTILE_SECRET_KEY) {
    console.error("Contact form misconfigured: missing SMTP or Turnstile env vars")
    return { success: false, message: UNAVAILABLE_MESSAGE }
  }

  // Honeypot check - if filled, it's likely a bot. Return success to the bot
  // to avoid retries.
  const honeypot = readField(formData, "website_url").trim()
  if (honeypot) {
    console.warn("Honeypot triggered on contact form submission")
    return {
      success: true,
      message: "Thank you for your message! I'll get back to you soon.",
    }
  }

  const now = Date.now()
  const headersList = await headers()
  const ip = getClientIp(headersList)
  const rateLimitKey = ip ?? "unknown"

  if (isRateLimited(rateLimitKey, now)) {
    return {
      success: false,
      message:
        "You've sent several messages recently. Please wait a few minutes before trying again, or email hi@notedwin.dev directly.",
    }
  }

  const name = readField(formData, "name").trim()
  const email = readField(formData, "email").trim()
  const subject = readField(formData, "subject").trim()
  const message = readField(formData, "message").trim()
  const turnstileToken = readField(formData, "cf-turnstile-response").trim()

  if (!name || !email || !subject || !message) {
    return {
      success: false,
      message: "Please fill in all fields.",
    }
  }

  if (!turnstileToken) {
    return {
      success: false,
      message: "Please complete the captcha verification.",
    }
  }

  if (name.length > LIMITS.name) {
    return { success: false, message: `Name must be ${LIMITS.name} characters or fewer.` }
  }
  if (email.length > LIMITS.email) {
    return { success: false, message: "Please enter a valid email address." }
  }
  if (subject.length > LIMITS.subject) {
    return { success: false, message: `Subject must be ${LIMITS.subject} characters or fewer.` }
  }
  if (message.length > LIMITS.message) {
    return { success: false, message: `Message must be ${LIMITS.message} characters or fewer.` }
  }

  if (CONTROL_CHARS_SINGLE_LINE.test(name)) {
    return { success: false, message: "Name contains invalid characters." }
  }
  if (CONTROL_CHARS_SINGLE_LINE.test(email)) {
    return { success: false, message: "Please enter a valid email address." }
  }
  if (CONTROL_CHARS_SINGLE_LINE.test(subject)) {
    return { success: false, message: "Subject contains invalid characters." }
  }
  if (CONTROL_CHARS_MESSAGE.test(message)) {
    return { success: false, message: "Message contains invalid characters." }
  }

  if (!EMAIL_PATTERN.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email address.",
    }
  }

  // Spam filter (scored) runs before Turnstile so an invalid submission does
  // not consume the user's single-use captcha token.
  if (isSpam(subject, message)) {
    console.warn("Spam filter triggered on contact form submission")
    return {
      success: false,
      message:
        "Your message could not be sent because it looked like promotional or automated outreach. If this is a genuine inquiry, please rephrase it in your own words and try again, or email hi@notedwin.dev directly.",
    }
  }

  const hasMX = await hasValidMXRecord(email)
  if (!hasMX) {
    return {
      success: false,
      message: "The email domain provided does not seem to be valid.",
    }
  }

  // All pre-checks passed; count this attempt before consuming the Turnstile
  // token.
  recordSubmission(rateLimitKey, now)

  const verification = await verifyTurnstileToken(turnstileToken, ip)
  if (!verification.success) {
    return {
      success: false,
      message: verification.message || "Captcha verification failed.",
    }
  }

  try {
    const emailResult = await sendOwnerNotification(
      smtpConfig,
      name,
      email,
      subject,
      message
    )

    if (!emailResult.success) {
      console.error("Failed to send email:", emailResult.error)
      return {
        success: false,
        message: "Failed to send email. Please try again later.",
      }
    }

    // Confirmation email must not block or fail the owner notification
    // response. `after` runs it after the response is sent.
    const normalizedMessage = message.replace(/\r\n|\r/g, "\n")
    try {
      after(async () => {
        await forwardConfirmationEmail(smtpConfig, name, email, {
          subject,
          message: normalizedMessage,
        })
      })
    } catch (error) {
      // Fallback if `after` is unavailable in a given runtime.
      console.error("Scheduling confirmation email failed:", error)
      void forwardConfirmationEmail(smtpConfig, name, email, {
        subject,
        message: normalizedMessage,
      }).catch(() => undefined)
    }

    return {
      success: true,
      message: "Thank you for your message! I'll get back to you soon.",
    }
  } catch (error) {
    console.error("Contact form submission error:", error)
    return {
      success: false,
      message:
        "An error occurred while sending your message. Please try again later.",
    }
  }
}
