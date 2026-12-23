import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { DEFAULT_OG_IMAGE } from "@/lib/site"

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="bg-canvas">
      <div className="site-container pb-10 pt-6 md:pb-10 md:pt-8 lg:pb-8 lg:pt-10">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted sm:text-[11px]">
            Full-stack developer
          </p>
          <p className="hidden text-[11px] font-medium uppercase tracking-[0.14em] text-muted sm:block">
            Kuala Lumpur, Malaysia
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 md:mt-10 md:grid-cols-12 md:gap-8">
          <div className="min-w-0 md:col-span-7">
            <h1
              id="hero-heading"
              className="whitespace-nowrap font-display text-[clamp(3.5rem,8.8vw,8rem)] font-normal leading-[0.86] tracking-[-0.045em] text-ink"
            >
              Edwin Ng
              <span aria-hidden="true" className="text-accent">
                .
              </span>
            </h1>
            <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.55] text-muted md:max-w-[46ch] md:text-[19px] lg:text-[21px]">
              I&apos;m Edwin Ng (NotEdwin). I build full-stack web apps.
              I&apos;m a self-taught developer working with TypeScript, Next.js,
              Node.js and Vue.js.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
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

          <div className="hidden min-w-0 md:col-span-5 md:col-start-8 md:block">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[240px] overflow-hidden rounded-control bg-stone ring-1 ring-ink/10 lg:max-w-[280px]">
              <Image
                src="/images/profile-linkedin.jpg"
                alt={DEFAULT_OG_IMAGE.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 280px, 240px"
                className="h-full w-full object-cover object-[50%_22%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
