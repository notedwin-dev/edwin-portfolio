import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { WorkGallery } from "@/components/work-gallery"
import { getProfile } from "@/lib/site"

export function Projects() {
  const github = getProfile("github")

  return (
    <section
      id="projects"
      data-ink-section
      aria-labelledby="projects-heading"
      className="scroll-mt-24 bg-ink text-white"
    >
      <div className="site-container pb-20 pt-12 sm:pb-24 sm:pt-14 lg:pb-28">
        <div className="grid grid-cols-1 gap-6 border-b border-line-ink pb-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
              01 / Selected work
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-[clamp(2.5rem,4.6vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-white"
            >
              Selected work
            </h2>
            <p className="mt-3 max-w-[64ch] text-[16px] leading-relaxed text-white/65">
              Six things I&apos;ve built: personal products, company work and
              open-source projects.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-5 lg:justify-self-end">
            <Link
              href="/projects"
              className="group inline-flex min-h-11 items-center gap-2 rounded-control text-[14px] font-medium text-white/80 transition-colors hover:text-white"
            >
              All projects &amp; case studies
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="mt-8 lg:mt-9">
          <WorkGallery tone="ink" />
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line-ink pt-8 lg:mt-20">
          <Link
            href="/projects"
            className="group inline-flex min-h-12 items-center gap-2 rounded-control border border-white/25 px-5 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            All projects &amp; case studies
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-control text-[14px] font-medium text-white/65 transition-colors hover:text-white"
          >
            GitHub profile
            <ArrowUpRight
              className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
