"use client"

import { useEffect, useRef, useState, type FocusEvent } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Send, Github, Linkedin } from "lucide-react"
import { submitContactForm, type ContactFormState } from "@/app/actions"
import { useActionState } from "react"
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile"
import { getProfile } from "@/lib/site"

const FIELD_FOCUS_TOP_OFFSET = 96

function handleFieldFocus(event: FocusEvent<HTMLElement>) {
  const element = event.currentTarget
  window.requestAnimationFrame(() => {
    if (element.getBoundingClientRect().top < FIELD_FOCUS_TOP_OFFSET) {
      element.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  })
}

export function Contact() {
  const github = getProfile("github")
  const linkedin = getProfile("linkedin")
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const turnstileRef = useRef<TurnstileInstance | undefined>(undefined)
  const lastHandledStateRef = useRef<ContactFormState | null>(null)
  const [state, action, isPending] = useActionState(submitContactForm, null)
  const [token, setToken] = useState<string>("")
  const [captchaMessage, setCaptchaMessage] = useState<string | null>(null)
  const autoRetryUsedRef = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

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
      ref={sectionRef}
      id="contact"
      className="scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8 bg-gray-950/50"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Let&apos;s Work Together</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                I&apos;m always interested in new opportunities and exciting projects. Whether you&apos;re looking for a
                full-stack developer or need help with your next big idea, let&apos;s connect and discuss how we can work
                together.
              </p>

              <div className="space-y-6">
                <a
                  className="flex min-h-11 items-center"
                  href="mailto:hi@notedwin.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="p-3 bg-gray-800 rounded-lg mr-4">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Email</p>
                    <p className="text-gray-400">hi@notedwin.dev</p>
                  </div>
                </a>

                <div className="flex items-center">
                  <div className="p-3 bg-gray-800 rounded-lg mr-4">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Location</p>
                    <p className="text-gray-400">Kuala Lumpur, Malaysia</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 pt-4">
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${github.label} profile for Edwin Ng (opens in a new tab)`}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center p-3 bg-gray-800 rounded-lg hover:bg-gray-700 hover:scale-110 transition-all duration-300 group"
                  >
                    <Github
                      className="h-6 w-6 text-white group-hover:text-purple-400 transition-colors duration-300"
                      aria-hidden="true"
                      focusable="false"
                    />
                  </a>
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${linkedin.label} profile for Edwin Ng (opens in a new tab)`}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center p-3 bg-gray-800 rounded-lg hover:bg-gray-700 hover:scale-110 transition-all duration-300 group"
                  >
                    <Linkedin
                      className="h-6 w-6 text-white group-hover:text-blue-400 transition-colors duration-300"
                      aria-hidden="true"
                      focusable="false"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardContent className="p-8">
                {!turnstileSiteKey ? (
                  <div className="space-y-4 text-center" role="status">
                    <h3 className="text-xl font-semibold text-white">
                      Contact form temporarily unavailable
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-300">
                      The spam-verification widget isn&apos;t configured right now, so the
                      form can&apos;t be submitted. Please send your message directly by
                      email instead.
                    </p>
                    <a
                      href="mailto:hi@notedwin.dev"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Email hi@notedwin.dev
                    </a>
                  </div>
                ) : (
                  <form
                    ref={formRef}
                    action={action}
                    className="space-y-6"
                    aria-busy={isPending}
                  >
                    <p
                      id="contact-intent-note"
                      className="rounded-md border border-gray-800 bg-gray-950/40 px-3 py-2 text-xs leading-relaxed text-gray-300 sm:text-sm"
                    >
                      Use this form for project enquiries, hiring,
                      collaborations, or a personal reply I&apos;ve invited.
                      Cold sales pitches, marketing offers, and unrelated
                      personal requests won&apos;t be answered.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                          Name
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          maxLength={100}
                          autoComplete="name"
                          disabled={isPending}
                          onFocus={handleFieldFocus}
                          className="min-h-11 scroll-mt-28 bg-gray-800 border-gray-700 text-white focus:border-gray-600"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                          Email
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          maxLength={254}
                          autoComplete="email"
                          inputMode="email"
                          disabled={isPending}
                          onFocus={handleFieldFocus}
                          className="min-h-11 scroll-mt-28 bg-gray-800 border-gray-700 text-white focus:border-gray-600"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                        Subject
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        maxLength={150}
                        autoComplete="off"
                        disabled={isPending}
                        onFocus={handleFieldFocus}
                        className="min-h-11 scroll-mt-28 bg-gray-800 border-gray-700 text-white focus:border-gray-600"
                        placeholder="Project inquiry"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        maxLength={5000}
                        autoComplete="off"
                        disabled={isPending}
                        onFocus={handleFieldFocus}
                        aria-describedby="contact-intent-note message-hint"
                        className="min-h-28 scroll-mt-28 bg-gray-800 border-gray-700 text-white focus:border-gray-600"
                        placeholder="Tell me about your project..."
                      />
                      <p id="message-hint" className="mt-1 text-xs text-gray-400">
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
                          theme: "dark",
                        }}
                      />
                      <input type="hidden" name="cf-turnstile-response" value={token} />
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
                          captchaMessage ? "text-amber-300" : "text-gray-400"
                        }`}
                      >
                        {captchaMessage
                          ? captchaMessage
                          : token
                            ? "Verification complete."
                            : "Complete the verification check to enable sending."}
                      </p>
                      {captchaMessage && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={resetCaptcha}
                          disabled={isPending}
                          className="min-h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
                        >
                          Retry verification
                        </Button>
                      )}
                    </div>

                    <p
                      id="contact-privacy-note"
                      className="text-xs leading-relaxed text-gray-400"
                    >
                      To block spam, your subject and message may be screened by
                      Google&apos;s Gemini Decisions API, and your email address
                      may be checked with a third-party email verification
                      provider. Your name and IP address are not sent to these
                      services.
                    </p>

                    <Button
                      type="submit"
                      disabled={isPending || !token}
                      aria-describedby="contact-privacy-note"
                      className="min-h-11 w-full scroll-mt-28 bg-white text-black hover:bg-gray-200 transition-colors"
                    >
                      {isPending ? (
                        "Sending your message…"
                      ) : !token ? (
                        "Complete verification to send"
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" aria-hidden="true" />
                          Send Message
                        </>
                      )}
                    </Button>

                    {isPending && (
                      <p
                        role="status"
                        aria-live="polite"
                        className="text-center text-sm text-gray-300"
                      >
                        Submitting your message securely. Please wait…
                      </p>
                    )}

                    {state && !isPending && (
                      <p
                        role={state.success ? "status" : "alert"}
                        aria-live={state.success ? "polite" : "assertive"}
                        className={`text-center text-sm ${
                          state.success ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {state.message}
                      </p>
                    )}
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
