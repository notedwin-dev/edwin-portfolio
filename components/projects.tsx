import Link from "next/link"
import { ProjectMedia } from "@/components/project-media"
import {
  getProjectMedia,
  isProjectMediaKey,
  type ProjectMediaKey,
} from "@/lib/project-media"
import { getCaseStudy } from "@/lib/case-studies"
import {
  communityProjects,
  featuredProjects,
  type PortfolioProject,
} from "@/lib/featured-projects"
import { getProfile } from "@/lib/site"
import { cn } from "@/lib/utils"

interface WorkEntry {
  id: string
  title: string
  mediaKey: ProjectMediaKey
  status: string
  live: boolean
  deck: string
  role?: string
  caseStudyHref?: string
  links: { label: string; href: string }[]
}

const SIZES = {
  five: "(min-width: 1320px) 490px, (min-width: 768px) calc((100vw - 112px) * 0.42), calc(100vw - 40px)",
  six: "(min-width: 1320px) 590px, (min-width: 768px) calc((100vw - 112px) * 0.5), calc(100vw - 40px)",
  seven:
    "(min-width: 1320px) 700px, (min-width: 768px) calc((100vw - 112px) * 0.58), calc(100vw - 40px)",
  eight:
    "(min-width: 1320px) 800px, (min-width: 768px) calc((100vw - 112px) * 0.66), calc(100vw - 40px)",
}

function getCaseStudyEntry(slug: string): WorkEntry {
  const study = getCaseStudy(slug)
  if (!study) {
    throw new Error(`Missing case study: ${slug}`)
  }
  if (!isProjectMediaKey(study.slug)) {
    throw new Error(`Missing project media: ${study.slug}`)
  }
  const status = /source/i.test(study.statusLabel)
    ? study.statusLabel
    : `${study.statusLabel} · ${study.sourceLabel.toLowerCase()} source`

  return {
    id: study.slug,
    title: study.name,
    mediaKey: study.slug,
    status,
    live: study.statusTone === "public",
    deck: study.summary,
    caseStudyHref: `/projects/${study.slug}`,
    links: study.links
      .filter((link) => link.kind === "external")
      .map((link) => ({ label: link.label, href: link.href })),
  }
}

function getOpenSourceEntry(project: PortfolioProject | undefined): WorkEntry {
  if (!project) {
    throw new Error("Missing open-source project data")
  }
  if (!isProjectMediaKey(project.id)) {
    throw new Error(`Missing project media: ${project.id}`)
  }
  return {
    id: project.id,
    title: project.title,
    mediaKey: project.id,
    status: project.status.label,
    live: project.status.kind === "live",
    deck: project.purpose,
    role: project.role,
    links: project.links
      .filter((link) => link.kind === "repo")
      .map((link) => ({ label: link.label, href: link.href })),
  }
}

function StatusLine({ entry }: { entry: WorkEntry }) {
  return (
    <p className="flex items-start gap-2 text-[13px] leading-relaxed text-muted">
      <span
        className={cn(
          "mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full",
          entry.live ? "bg-live" : "bg-muted/50",
        )}
        aria-hidden="true"
      />
      <span>{entry.status}</span>
    </p>
  )
}

function EntryText({ entry }: { entry: WorkEntry }) {
  return (
    <div className="min-w-0">
      <StatusLine entry={entry} />
      <h3 className="mt-1.5 text-xl font-semibold leading-tight tracking-tight text-ink sm:mt-2 sm:text-2xl">
        {entry.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted sm:mt-2 sm:text-[15px]">
        {entry.deck}
      </p>
      {entry.role ? (
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          <span className="font-medium text-ink">Role:</span> {entry.role}
        </p>
      ) : null}
      <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
        {entry.caseStudyHref ? (
          <Link
            href={entry.caseStudyHref}
            className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-accent underline decoration-accent/70 decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
          >
            Read the {entry.title} case study
          </Link>
        ) : null}
        {entry.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-ink underline decoration-ink/50 decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
          >
            {link.label}
            <span className="sr-only">
              {" "}
              for {entry.title} (opens in new tab)
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

export function Projects() {
  const zenfinance = getCaseStudyEntry("zenfinance")
  const aimis = getCaseStudyEntry("aimis")
  const suduAi = getCaseStudyEntry("sudu-ai")
  const missValentina = getCaseStudyEntry("miss-valentina")
  const devoverflow = getOpenSourceEntry(
    featuredProjects.find((project) => project.id === "devoverflow"),
  )
  const apspace = getOpenSourceEntry(
    communityProjects.find((project) => project.id === "apspace"),
  )
  const github = getProfile("github")

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="site-container py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-3 border-b border-line pb-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <h2
              id="projects-heading"
              className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Selected work
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Six projects across independent products, company work and open
            source — selected work with real product images and legacy captures.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12 lg:mt-10 lg:gap-x-8 lg:gap-y-14">
          <article className="min-w-0 md:col-span-7">
            <ProjectMedia
              asset={getProjectMedia(zenfinance.mediaKey).cover}
              sizes={SIZES.seven}
              aspectRatio="16 / 9"
              showCaption={false}
            />
            <div className="mt-4">
              <EntryText entry={zenfinance} />
            </div>
          </article>

          <article className="min-w-0 md:col-span-5">
            <ProjectMedia
              asset={getProjectMedia(aimis.mediaKey).cover}
              sizes={SIZES.five}
              aspectRatio="16 / 9"
              showCaption={false}
            />
            <div className="mt-4">
              <EntryText entry={aimis} />
            </div>
          </article>

          <article className="min-w-0 md:col-span-12">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center lg:gap-8">
              <div className="min-w-0 md:order-1 md:col-span-8">
                <ProjectMedia
                  asset={getProjectMedia(suduAi.mediaKey).cover}
                  sizes={SIZES.eight}
                  aspectRatio="16 / 9"
                  showCaption={false}
                />
              </div>
              <div className="min-w-0 md:order-2 md:col-span-4">
                <EntryText entry={suduAi} />
              </div>
            </div>
          </article>

          <article className="min-w-0 md:col-span-12">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center lg:gap-8">
              <div className="min-w-0 md:order-1 md:col-span-5">
                <EntryText entry={missValentina} />
              </div>
              <div className="min-w-0 md:order-2 md:col-span-7">
                <ProjectMedia
                  asset={getProjectMedia(missValentina.mediaKey).cover}
                  sizes={SIZES.seven}
                  aspectRatio="16 / 9"
                  showCaption={false}
                />
              </div>
            </div>
          </article>

          <article className="min-w-0 md:col-span-6">
            <ProjectMedia
              asset={getProjectMedia(devoverflow.mediaKey).cover}
              sizes={SIZES.six}
              aspectRatio="16 / 9"
              showCaption={false}
            />
            <div className="mt-4">
              <EntryText entry={devoverflow} />
            </div>
          </article>

          <article className="min-w-0 md:col-span-6">
            <ProjectMedia
              asset={getProjectMedia(apspace.mediaKey).cover}
              sizes={SIZES.six}
              aspectRatio="16 / 9"
              showCaption={false}
            />
            <div className="mt-4">
              <EntryText entry={apspace} />
            </div>
          </article>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 lg:mt-12">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-ink underline decoration-ink/50 decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
          >
            All projects &amp; case studies
          </Link>
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-muted underline decoration-muted/80 decoration-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-accent"
          >
            GitHub profile
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
