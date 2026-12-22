"use client"

import { useEffect, useRef, useState, type FocusEvent } from "react"
import { useActionState } from "react"
import { Mail, MapPin, Send } from "lucide-react"
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile"
import { submitContactForm, type ContactFormState } from "@/app/actions"
import { getProfile } from "@/lib/site"
import { cn } from "@/lib/utils"

const FIELD_FOCUS_TOP_OFFSET = 96

const FIELD_CLASS =
  "min-h-11 w-full scroll-mt-28 rounded-control border border-line bg-surface px-3 py-2 text-[15px] text-ink placeholder:text-muted/70 transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-60"

const LABEL_CLASS = "mb-1.5 block text-[13px] font-medium text-ink"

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
      <div
        className={cn(
          "site-container grid grid-cols-1 gap-10 py-20 sm:py-24",
          turnstileSiteKey
            ? "lg:grid-cols-12 lg:gap-8 lg:py-28"
            : "lg:gap-12 lg:py-24",
        )}
      >
        <div className={cn("min-w-0", turnstileSiteKey && "lg:col-span-5")}>
          <div
            className={cn(
              !turnstileSiteKey &&
                "lg:grid lg:grid-cols-12 lg:items-end lg:gap-8",
            )}
          >
            <div
              className={cn(
                "min-w-0",
                !turnstileSiteKey && "lg:col-span-7",
              )}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
                06 / Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-4 font-display text-[clamp(3.25rem,6vw,5.25rem)] font-normal leading-[0.95] tracking-[-0.03em] text-white"
              >
                Let&apos;s talk
                <span aria-hidden="true" className="text-accent-ink">
                  .
                </span>
              </h2>
              <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-white/70">
                I&apos;m open to freelance work, full-time roles and
                interesting projects. Send me a note.
              </p>
            </div>

            <div
              className={cn(
                "mt-8 space-y-4",
                !turnstileSiteKey &&
                  "lg:col-span-4 lg:col-start-9 lg:mt-0",
              )}
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
                  Email
                </p>
                <a
                  href="mailto:hi@notedwin.dev"
                  className="mt-1 inline-flex min-h-11 items-center rounded-control text-[22px] font-medium leading-tight text-white underline decoration-white/30 decoration-1 underline-offset-[6px] transition-colors hover:decoration-white"
                >
                  hi@notedwin.dev
                </a>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
                  Location
                </p>
                <p className="mt-1 flex min-h-11 items-center gap-2 text-[15px] text-white/80">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Kuala Lumpur, Malaysia
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-control text-[14px] font-medium text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  GitHub
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-control text-[14px] font-medium text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  LinkedIn
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={cn("min-w-0", turnstileSiteKey && "lg:col-span-7")}>
          <div
            className={cn(
              "rounded-plate bg-canvas p-5 text-ink sm:p-7",
              turnstileSiteKey && "lg:p-8",
            )}
          >
            {!turnstileSiteKey ? (
              <div
                className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
                role="status"
              >
                <div className="min-w-0">
                  <h3 className="text-[20px] font-medium tracking-tight text-ink">
                    The contact form isn&apos;t available right now
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    You can email me directly instead.
                  </p>
                </div>
                <a
                  href="mailto:hi@notedwin.dev"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-control bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-accent sm:self-auto"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email me
                </a>
              </div>
            ) : (
              <form
                ref={formRef}
                action={action}
                className="space-y-4"
                aria-busy={isPending}
              >
                <h3 className="text-[20px] font-medium tracking-tight text-ink">
                  Send a message
                </h3>
                <p
                  id="contact-intent-note"
                  className="rounded-control border border-line bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-muted sm:text-[13px]"
                >
                  Use this form for project work, hiring, or collaboration. I
                  won&apos;t reply to sales pitches, marketing offers or
                  unrelated requests.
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
                  <p
                    id="message-hint"
                    className="mt-1 text-left text-xs text-muted"
                  >
                    Up to 5,000 characters.
                  </p>
                </div>

                <div className="flex flex-col items-start">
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
                    className={`mt-1 text-left text-xs ${
                      captchaMessage ? "text-danger" : "text-muted"
                    }`}
                  >
                    {captchaMessage
                      ? captchaMessage
                      : token
                        ? "Verification complete."
                        : "Complete the verification to send."}
                  </p>
                  {captchaMessage && (
                    <button
                      type="button"
                      onClick={resetCaptcha}
                      disabled={isPending}
                      className="mt-2 inline-flex min-h-11 items-center justify-center rounded-control border border-line bg-surface px-4 text-[13px] font-medium text-ink transition-colors hover:bg-stone/60 disabled:cursor-not-allowed disabled:opacity-60"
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

                {isPending && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="text-left text-sm text-muted"
                  >
                    Sending your message. Please wait…
                  </p>
                )}

                {state && !isPending && (
                  <p
                    role={state.success ? "status" : "alert"}
                    aria-live={state.success ? "polite" : "assertive"}
                    className={`text-left text-sm ${
                      state.success ? "text-live" : "text-danger"
                    }`}
                  >
                    {state.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isPending || !token}
                  aria-describedby="contact-privacy-note"
                  className="inline-flex min-h-12 w-full scroll-mt-28 items-center justify-center rounded-control bg-ink px-5 text-[15px] font-medium text-white transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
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
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
