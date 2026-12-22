import Image from "next/image"
import Link from "next/link"
import { DEFAULT_OG_IMAGE } from "@/lib/site"

const RESUME_HREF = "/Edwin-Ng-Resume.pdf"

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="border-b border-line">
      <div className="site-container grid grid-cols-1 items-center gap-10 py-12 sm:py-14 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="min-w-0 lg:col-span-7">
          <p className="text-sm font-medium text-muted">
            Full-stack developer · Kuala Lumpur, Malaysia
          </p>
          <h1
            id="hero-heading"
            className="mt-4 max-w-[19ch] text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            Edwin Ng, known online as NotEdwin, builds full-stack web applications.
          </h1>
          <p className="mt-5 max-w-measure text-[17px] leading-relaxed text-muted">
            Self-taught developer working across TypeScript, Next.js, Node.js
            and Vue.js — from privacy-first side projects to production ERP and
            fintech tooling.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-ink px-5 text-[15px] font-medium text-white transition-colors hover:bg-accent"
            >
              See selected work
            </Link>
            <a
              href={RESUME_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line bg-surface px-4 text-[15px] font-medium text-ink transition-colors hover:border-ink/25 hover:bg-line/40"
            >
              Résumé
              <span className="sr-only"> (PDF, opens in new tab)</span>
            </a>
            <Link
              href="#contact"
              className="inline-flex min-h-11 items-center rounded-lg px-1 text-[15px] font-medium text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
            >
              Get in touch
            </Link>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5 lg:justify-self-end">
          <div className="w-full max-w-[240px] sm:max-w-[320px] lg:max-w-[400px]">
            <div className="relative aspect-square overflow-hidden rounded-xl border border-line bg-surface">
              <Image
                src="/images/profile.jpg"
                alt={DEFAULT_OG_IMAGE.alt}
                width={800}
                height={800}
                priority
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 320px, 240px"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
