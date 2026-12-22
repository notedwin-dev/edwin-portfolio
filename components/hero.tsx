import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { DEFAULT_OG_IMAGE } from "@/lib/site"

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="bg-canvas">
      <div className="site-container flex flex-col md:min-h-[520px]">
        <div className="flex items-center justify-between gap-6 border-b border-line py-4 md:py-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            Full-stack developer
          </p>
          <p className="hidden text-[11px] font-medium uppercase tracking-[0.14em] text-muted md:block">
            Kuala Lumpur, Malaysia
          </p>
          <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-control bg-stone ring-1 ring-ink/10 md:hidden">
            <Image
              src="/images/profile.jpg"
              alt={DEFAULT_OG_IMAGE.alt}
              fill
              priority
              sizes="64px"
              className="h-full w-full object-cover object-[50%_22%]"
            />
          </div>
        </div>

        <h1
          id="hero-heading"
          className="mt-5 whitespace-nowrap font-display text-[clamp(4rem,18.5vw,11rem)] font-normal leading-[0.84] tracking-[-0.045em] text-ink md:mt-8"
        >
          Edwin Ng
          <span aria-hidden="true" className="text-accent">
            .
          </span>
        </h1>

        <div className="mt-6 grid grid-cols-1 items-end gap-8 pb-8 sm:pb-10 md:mt-auto md:grid-cols-12 md:gap-x-8 md:pb-8 md:pt-6">
          <div className="min-w-0 md:col-span-7">
            <p className="max-w-[44ch] text-[17px] leading-[1.5] text-muted md:text-[21px]">
              I&apos;m Edwin Ng (NotEdwin). I build full-stack web apps.
              I&apos;m a self-taught developer working with TypeScript, Next.js,
              Node.js and Vue.js.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="#projects"
                className="inline-flex min-h-12 items-center justify-center rounded-control bg-ink px-6 text-[15px] font-medium text-white transition-colors hover:bg-accent"
              >
                See selected work
              </Link>
              <Link
                href="#contact"
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-control px-1 text-[15px] font-medium text-ink transition-colors hover:text-accent"
              >
                Get in touch
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="hidden min-w-0 md:col-span-4 md:col-start-9 md:block md:justify-self-end">
            <div className="relative h-60 w-48 overflow-hidden rounded-control bg-stone ring-1 ring-ink/10">
              <Image
                src="/images/profile.jpg"
                alt={DEFAULT_OG_IMAGE.alt}
                fill
                priority
                sizes="192px"
                className="h-full w-full object-cover object-[50%_22%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
