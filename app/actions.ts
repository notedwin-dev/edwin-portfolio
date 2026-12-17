"use server"

import nodemailer from "nodemailer"
import { headers } from "next/headers"
import { after } from "next/server"
import { promises as dns } from "dns"
import { isIP } from "node:net"
import {
  screenContactMessage,
  screenContactMessageHeuristically,
} from "@/lib/contact-screening"
import { verifyEmailDeliverability } from "@/lib/email-verification"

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

const SAFE_ERROR_NAME_PATTERN = /^[A-Za-z][A-Za-z0-9_]{0,39}$/

type SafeErrorMetadata = {
  name: string
  responseCode?: number
}

// SMTP/provider errors can include recipient addresses, headers, message
// bodies, and server response text. Only log a sanitized error name and an
// optional numeric SMTP response code.
const getSafeErrorMetadata = (error: unknown): SafeErrorMetadata => {
  if (!(error instanceof Error)) {
    return { name: "UnknownError" }
  }

  const name = SAFE_ERROR_NAME_PATTERN.test(error.name) ? error.name : "Error"
  const metadata: SafeErrorMetadata = { name }
  const candidate = error as Error & { responseCode?: unknown }
  if (
    typeof candidate.responseCode === "number" &&
    Number.isInteger(candidate.responseCode) &&
    candidate.responseCode >= 100 &&
    candidate.responseCode <= 599
  ) {
    metadata.responseCode = candidate.responseCode
  }
  return metadata
}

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
): Promise<
  { success: true } | { success: false; metadata: SafeErrorMetadata }
> => {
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
    const metadata = getSafeErrorMetadata(error)
    console.error("Email sending failed:", metadata)
    return {
      success: false,
      metadata,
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
    console.error(
      "Error sending confirmation email:",
      getSafeErrorMetadata(error)
    )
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
    console.error(
      "Turnstile verification error:",
      getSafeErrorMetadata(error)
    )
    return { success: false, message: "Verification service unavailable" }
  }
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
//
// Two separate buckets:
// - per-IP attempt bucket: counts every request that reaches the token/
//   Turnstile stage, including missing and bogus tokens, so those requests are
//   still rate-limited per IP.
// - global verified bucket: only incremented after Turnstile validates, so
//   missing/bogus-token traffic and unverified scripts cannot exhaust the
//   shared submission quota.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const MAX_ATTEMPTS_PER_IP = 5
const MAX_VERIFIED_SUBMISSIONS_GLOBAL = 60
const MAX_TRACKED_IPS = 1000

const attemptsByIp = new Map<string, number[]>()
let verifiedGlobalSubmissions: number[] = []

const pruneTimestamps = (timestamps: number[], now: number): number[] =>
  timestamps.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)

const pruneTrackedIps = (now: number): void => {
  if (attemptsByIp.size <= MAX_TRACKED_IPS) return
  for (const [key, timestamps] of attemptsByIp) {
    if (pruneTimestamps(timestamps, now).length === 0) {
      attemptsByIp.delete(key)
    }
  }
}

function isRateLimited(ip: string, now: number): boolean {
  const recentAttempts = pruneTimestamps(attemptsByIp.get(ip) ?? [], now)
  if (recentAttempts.length > 0) {
    attemptsByIp.set(ip, recentAttempts)
  } else {
    attemptsByIp.delete(ip)
  }
  if (recentAttempts.length >= MAX_ATTEMPTS_PER_IP) {
    return true
  }
  verifiedGlobalSubmissions = pruneTimestamps(verifiedGlobalSubmissions, now)
  return verifiedGlobalSubmissions.length >= MAX_VERIFIED_SUBMISSIONS_GLOBAL
}

function recordAttempt(ip: string, now: number): void {
  const recentAttempts = pruneTimestamps(attemptsByIp.get(ip) ?? [], now)
  recentAttempts.push(now)
  attemptsByIp.set(ip, recentAttempts)
  pruneTrackedIps(now)
}

function recordVerifiedSubmission(now: number): boolean {
  verifiedGlobalSubmissions = pruneTimestamps(verifiedGlobalSubmissions, now)
  if (verifiedGlobalSubmissions.length >= MAX_VERIFIED_SUBMISSIONS_GLOBAL) {
    return false
  }
  verifiedGlobalSubmissions.push(now)
  return true
}

function getClientIp(headersList: Headers): string | undefined {
  // Prefer headers controlled by the hosting platform. On Vercel,
  // x-vercel-forwarded-for is overwritten at the edge and cannot be forged by
  // clients; it also survives an upstream proxy better than x-forwarded-for.
  // The remaining headers are fallbacks for local/CI and non-Vercel hosts and
  // are only as trustworthy as the immediate proxy. For x-forwarded-for we use
  // the rightmost hop (appended by the closest proxy) rather than a
  // client-prependable first value. The in-memory limiter stays defense-in-depth.
  const firstToken = (value: string | null): string | undefined => {
    const token = value?.split(",")[0]?.trim()
    return token || undefined
  }
  const lastToken = (value: string | null): string | undefined => {
    const tokens = value
      ?.split(",")
      .map((token) => token.trim())
      .filter(Boolean)
    return tokens?.at(-1)
  }
  const candidates = [
    firstToken(headersList.get("x-vercel-forwarded-for")),
    firstToken(headersList.get("cf-connecting-ip")),
    firstToken(headersList.get("x-real-ip")),
    lastToken(headersList.get("x-forwarded-for")),
  ]
  for (const raw of candidates) {
    if (raw && isIP(raw) !== 0) {
      return raw.toLowerCase()
    }
  }
  return undefined
}

function readField(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === "string" ? value : ""
}

const UNAVAILABLE_MESSAGE =
  "The contact form is temporarily unavailable. Please email hi@notedwin.dev directly."

const OUTREACH_REJECTION_MESSAGE =
  "Please use this contact form only for appropriate enquiries or opportunities — such as project work, hiring, collaborations, or a personal reply I've invited. Sales pitches, marketing offers, and unrelated promotions won't be answered."

const SPAM_REJECTION_MESSAGE =
  "This message couldn't be sent because it was flagged as spam or unsafe. If you believe this is a mistake, email hi@notedwin.dev directly."

const RATE_LIMIT_MESSAGE =
  "You've sent several messages recently. Please wait a few minutes before trying again, or email hi@notedwin.dev directly."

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
      message: RATE_LIMIT_MESSAGE,
    }
  }

  const name = readField(formData, "name").trim()
  const email = readField(formData, "email").trim()
  const subject = readField(formData, "subject").trim()
  const message = readField(formData, "message").trim()
  const turnstileToken = readField(formData, "cf-turnstile-response").trim()

  // Missing-token traffic is cheap but abusive; count it in the per-IP attempt
  // bucket and return before any Turnstile/DNS/MX/QEV/Gemini or SMTP work.
  if (!turnstileToken) {
    recordAttempt(rateLimitKey, now)
    return {
      success: false,
      message: "Please complete the captcha verification.",
    }
  }

  if (!name || !email || !subject || !message) {
    return {
      success: false,
      message: "Please fill in all fields.",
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

  // Zero-cost local heuristic screening runs before Turnstile so obvious
  // spam is rejected without consuming the single-use captcha token or any
  // paid/external verification quota.
  const heuristicScreening = screenContactMessageHeuristically(subject, message)
  if (heuristicScreening.blocked) {
    console.warn(
      "Contact screening blocked submission:",
      heuristicScreening.source,
      heuristicScreening.reason
    )
    return {
      success: false,
      message:
        heuristicScreening.reason === "outreach"
          ? OUTREACH_REJECTION_MESSAGE
          : SPAM_REJECTION_MESSAGE,
    }
  }

  // Count the per-IP attempt before consuming the Turnstile token. Bogus
  // tokens stay in this attempt bucket and never touch the global verified
  // submission quota or AI budget.
  recordAttempt(rateLimitKey, now)

  const verification = await verifyTurnstileToken(turnstileToken, ip)
  if (!verification.success) {
    return {
      success: false,
      message: verification.message || "Captcha verification failed.",
    }
  }

  // Only verified submissions count toward the shared global quota.
  if (!recordVerifiedSubmission(now)) {
    return {
      success: false,
      message: RATE_LIMIT_MESSAGE,
    }
  }

  // External and paid checks run only after Turnstile has validated. The
  // visitor's browser resets the single-use widget after any failure result so
  // a retry can obtain a fresh token.
  const hasMX = await hasValidMXRecord(email)
  if (!hasMX) {
    return {
      success: false,
      message: "The email domain provided does not seem to be valid.",
    }
  }

  // Optional mailbox deliverability check runs after local syntax + MX checks.
  // If the provider is unconfigured or unavailable it fails open deliberately
  // so genuine inquiries can still be delivered.
  const emailVerification = await verifyEmailDeliverability(email)
  if (!emailVerification.deliverable) {
    console.warn(
      "Email verification rejected contact form submission:",
      emailVerification.reason
    )
    return {
      success: false,
      message:
        "Please use a valid, deliverable email address. If you believe this is an error, email hi@notedwin.dev directly.",
    }
  }

  // Optional Gemini screening (daily AI budget) runs only after Turnstile and
  // the local heuristic prefilter. Rejection copy stays generic and does not
  // reveal scores or provider details.
  const screening = await screenContactMessage(subject, message)
  if (screening.blocked) {
    console.warn(
      "Contact screening blocked submission:",
      screening.source,
      screening.reason
    )
    return {
      success: false,
      message:
        screening.reason === "outreach"
          ? OUTREACH_REJECTION_MESSAGE
          : SPAM_REJECTION_MESSAGE,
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
      console.error("Failed to send email:", emailResult.metadata)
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
      console.error(
        "Scheduling confirmation email failed:",
        getSafeErrorMetadata(error)
      )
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
    console.error(
      "Contact form submission error:",
      getSafeErrorMetadata(error)
    )
    return {
      success: false,
      message:
        "An error occurred while sending your message. Please try again later.",
    }
  }
}
