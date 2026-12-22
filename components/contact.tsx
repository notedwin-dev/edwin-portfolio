"use client"

import { useEffect, useRef, useState, type FocusEvent } from "react"
import { useActionState } from "react"
import { Mail, MapPin, Send } from "lucide-react"
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile"
import { submitContactForm, type ContactFormState } from "@/app/actions"
import { getProfile } from "@/lib/site"

const FIELD_FOCUS_TOP_OFFSET = 96

const FIELD_CLASS =
  "min-h-11 w-full scroll-mt-28 rounded-lg border border-line bg-surface px-3 py-2 text-[15px] text-ink placeholder:text-muted transition-colors disabled:cursor-not-allowed disabled:opacity-60"

const LABEL_CLASS = "mb-1.5 block text-sm font-medium text-ink"

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function handleFieldFocus(event: FocusEvent<HTMLElement>) {
  const element = event.currentTarget
  window.requestAnimationFrame(() => {
    if (element.getBoundingClientRect().top < FIELD_FOCUS_TOP_OFFSET) {
      element.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "center",
      })
    }
  })
}

export function Contact() {
  const github = getProfile("github")
  const linkedin = getProfile("linkedin")
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const formRef = useRef<HTMLFormElement>(null)
  const turnstileRef = useRef<TurnstileInstance | undefined>(undefined)
  const lastHandledStateRef = useRef<ContactFormState | null>(null)
  const [state, action, isPending] = useActionState(submitContactForm, null)
  const [token, setToken] = useState<string>("")
  const [captchaMessage, setCaptchaMessage] = useState<string | null>(null)
  const autoRetryUsedRef = useRef(false)

  // Reset the single-use Turnstile token/widget after every action result.
  // On success also clear the form fields so a fresh message can be composed.
  useEffect(() => {
    if (!state || state === lastHandledStateRef.current) return
    lastHandledStateRef.current = state

    if (state.success) {
      formRef.current?.reset()
      setCaptchaMessage(null)
    } else {
      setCaptchaMessage(null)
    }
    setToken("")
    turnstileRef.current?.reset()
  }, [state])

  const resetCaptcha = () => {
    autoRetryUsedRef.current = false
    setToken("")
    setCaptchaMessage(null)
    turnstileRef.current?.reset()
  }

  // Reset the widget once automatically after an expiry/error so the user gets
  // a fresh challenge, but avoid an infinite reset loop if it keeps failing.
  const handleCaptchaFailure = (message: string) => {
    setToken("")
    setCaptchaMessage(message)
    if (!autoRetryUsedRef.current) {
      autoRetryUsedRef.current = true
      turnstileRef.current?.reset()
    }
  }

  return (
    <section
      id="contact"
      data-ink-section
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-ink text-white"
    >
      <div className="site-container grid grid-cols-1 gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-5">
          <h2
            id="contact-heading"
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Get in touch
          </h2>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-white/75">
            I&apos;m always interested in new opportunities and thoughtful
            projects. Whether you need a full-stack developer or want to talk
            through an idea, send a note.
          </p>

          <div className="mt-6 space-y-3">
            <div>
              <p className="text-[13px] font-medium text-white/60">Email</p>
              <a
                href="mailto:hi@notedwin.dev"
                className="mt-0.5 inline-flex min-h-11 items-center rounded-lg text-lg font-medium text-white underline decoration-white/70 decoration-2 underline-offset-4 transition-colors hover:decoration-white"
              >
                hi@notedwin.dev
              </a>
            </div>
            <div>
              <p className="text-[13px] font-medium text-white/60">Location</p>
              <p className="flex min-h-11 items-center gap-2 text-[15px] text-white/85">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                Kuala Lumpur, Malaysia
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1">
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-white/85 underline decoration-white/70 decoration-2 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                GitHub
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-white/85 underline decoration-white/70 decoration-2 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                LinkedIn
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="rounded-xl border border-white/10 bg-surface p-4 text-ink sm:p-7 lg:p-8">
            {!turnstileSiteKey ? (
              <div className="space-y-4" role="status">
                <h3 className="text-lg font-semibold text-ink">
                  Contact form temporarily unavailable
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  The spam-verification widget isn&apos;t configured right now,
                  so the form can&apos;t be submitted. Please send your message
                  directly by email instead.
                </p>
                <a
                  href="mailto:hi@notedwin.dev"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email hi@notedwin.dev
                </a>
              </div>
            ) : (
              <form
                ref={formRef}
                action={action}
                className="space-y-4"
                aria-busy={isPending}
              >
                <h3 className="text-lg font-semibold text-ink">
                  Send a message
                </h3>
                <p
                  id="contact-intent-note"
                  className="rounded-lg border border-line bg-canvas px-3 py-2 text-xs leading-relaxed text-muted sm:text-sm"
                >
                  Use this form for project enquiries, hiring, collaborations,
                  or a personal reply I&apos;ve invited. Cold sales pitches,
                  marketing offers, and unrelated personal requests won&apos;t
                  be answered.
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <label htmlFor="name" className={LABEL_CLASS}>
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      disabled={isPending}
                      onFocus={handleFieldFocus}
                      className={FIELD_CLASS}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={LABEL_CLASS}>
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      inputMode="email"
                      disabled={isPending}
                      onFocus={handleFieldFocus}
                      className={FIELD_CLASS}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className={LABEL_CLASS}>
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={150}
                    autoComplete="off"
                    disabled={isPending}
                    onFocus={handleFieldFocus}
                    className={FIELD_CLASS}
                    placeholder="Project inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className={LABEL_CLASS}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    maxLength={5000}
                    autoComplete="off"
                    disabled={isPending}
                    onFocus={handleFieldFocus}
                    aria-describedby="contact-intent-note message-hint"
                    className={`${FIELD_CLASS} min-h-28 resize-y`}
                    placeholder="Tell me about your project..."
                  />
                  <p id="message-hint" className="mt-1 text-xs text-muted">
                    Up to 5,000 characters.
                  </p>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <Turnstile
                    ref={turnstileRef}
                    siteKey={turnstileSiteKey}
                    onSuccess={(newToken) => {
                      autoRetryUsedRef.current = false
                      setToken(newToken)
                      setCaptchaMessage(null)
                    }}
                    onExpire={() => {
                      handleCaptchaFailure(
                        "Verification expired. A new check should appear shortly, or press Retry verification.",
                      )
                    }}
                    onError={() => {
                      handleCaptchaFailure(
                        "Verification failed to load. Press Retry verification, or email hi@notedwin.dev directly.",
                      )
                    }}
                    options={{
                      theme: "light",
                    }}
                  />
                  <input
                    type="hidden"
                    name="cf-turnstile-response"
                    value={token}
                  />
                  {/* Honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <input
                      type="text"
                      name="website_url"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-center text-xs ${
                      captchaMessage ? "text-danger" : "text-muted"
                    }`}
                  >
                    {captchaMessage
                      ? captchaMessage
                      : token
                        ? "Verification complete."
                        : "Complete the verification check to enable sending."}
                  </p>
                  {captchaMessage && (
                    <button
                      type="button"
                      onClick={resetCaptcha}
                      disabled={isPending}
                      className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line px-4 text-sm font-medium text-ink transition-colors hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Retry verification
                    </button>
                  )}
                </div>

                <p
                  id="contact-privacy-note"
                  className="text-xs leading-relaxed text-muted"
                >
                  To block spam, your subject and message may be screened by
                  Google&apos;s Gemini Decisions API, and your email address may
                  be checked with a third-party email verification provider.
                  Your name and IP address are not sent to these services.
                </p>

                <button
                  type="submit"
                  disabled={isPending || !token}
                  aria-describedby="contact-privacy-note"
                  className="inline-flex min-h-11 w-full scroll-mt-28 items-center justify-center rounded-lg bg-accent px-5 text-[15px] font-medium text-white transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPending ? (
                    "Sending your message…"
                  ) : !token ? (
                    "Complete verification to send"
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                      Send message
                    </>
                  )}
                </button>

                {isPending && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="text-center text-sm text-muted"
                  >
                    Submitting your message securely. Please wait…
                  </p>
                )}

                {state && !isPending && (
                  <p
                    role={state.success ? "status" : "alert"}
                    aria-live={state.success ? "polite" : "assertive"}
                    className={`text-center text-sm ${
                      state.success ? "text-live" : "text-danger"
                    }`}
                  >
                    {state.message}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
