import Link from "next/link"
import { ProjectMedia } from "@/components/project-media"
import { getProjectMedia, type ProjectMediaKey } from "@/lib/project-media"
import { caseStudies } from "@/lib/case-studies"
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
  role: string
  stack: string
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

// Homepage copy for the four case studies, kept faithful to lib/case-studies.ts.
const CASE_STUDY_COPY: Record<
  string,
  { deck: string; role: string; stack: string[] }
> = {
  zenfinance: {
    deck: "A privacy-first personal finance tracker that keeps the user's own Google Sheet as its source of truth, with client-side encryption, passkeys and permissioned Gemini insights.",
    role: "Solo developer — creator, product designer, full-stack engineer",
    stack: [
      "React 19",
      "TypeScript",
      "Google Sheets API",
      "Gemini API",
      "Web Crypto API",
    ],
  },
  aimis: {
    deck: "A voice-first AI mock interview platform with LiveKit rooms, criteria-weighted feedback reports and opt-in recruiter discovery.",
    role: "Solo developer — final-year project",
    stack: ["Next.js 16", "TypeScript", "PostgreSQL 17", "Prisma 7", "LiveKit"],
  },
  "sudu-ai": {
    deck: "An AI-powered ERP integrated with SQL Accounting Software — full-stack product work across part-time, internship and contract roles.",
    role: "Full Stack Developer — part-time, intern, then full-time contract",
    stack: [
      "Vue.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
    ],
  },
  "miss-valentina": {
    deck: "A roleplay-focused Discord bot built and maintained as a freelance project, rebuilt in Node.js with 120+ commands and Gemini AI personas.",
    role: "Freelance developer",
    stack: ["Node.js", "Discord.js", "Gemini API", "JavaScript"],
  },
}

function getCaseStudyEntry(slug: string): WorkEntry {
  const study = caseStudies.find((item) => item.slug === slug)
  if (!study) {
    throw new Error(`Missing case study: ${slug}`)
  }
  const copy = CASE_STUDY_COPY[slug]
  const status =
    slug === "miss-valentina"
      ? `${study.statusLabel} · ${study.sourceLabel.toLowerCase()} source`
      : study.statusLabel

  return {
    id: study.slug,
    title: study.name,
    mediaKey: study.slug as ProjectMediaKey,
    status,
    live: study.statusTone === "public",
    deck: copy?.deck ?? study.summary,
    role: copy?.role ?? study.role,
    stack: (copy?.stack ?? study.technologies.slice(0, 5)).join(" · "),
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
  return {
    id: project.id,
    title: project.title,
    mediaKey: project.id as ProjectMediaKey,
    status: project.status.label,
    live: false,
    deck: project.purpose,
    role: project.id === "devoverflow" ? "Independent project" : "Community project",
    stack: project.stack.slice(0, 5).join(" · "),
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
      <dl className="mt-2 space-y-1 text-[13px] leading-relaxed text-muted">
        <div className="flex gap-2">
          <dt className="shrink-0 font-medium text-ink">Role</dt>
          <dd>{entry.role}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="shrink-0 font-medium text-ink">Stack</dt>
          <dd>{entry.stack}</dd>
        </div>
      </dl>
      <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
        {entry.caseStudyHref ? (
          <Link
            href={entry.caseStudyHref}
            className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-accent underline decoration-accent/35 decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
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
            className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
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
            source — with the real screens and honest status for each.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12 lg:mt-10 lg:gap-x-8 lg:gap-y-14">
          <article className="min-w-0 md:col-span-7">
            <ProjectMedia
              asset={getProjectMedia(zenfinance.mediaKey).cover}
              sizes={SIZES.seven}
              aspectRatio="16 / 9"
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
                />
              </div>
            </div>
          </article>

          <article className="min-w-0 md:col-span-6">
            <ProjectMedia
              asset={getProjectMedia(devoverflow.mediaKey).cover}
              sizes={SIZES.six}
              aspectRatio="16 / 9"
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
            />
            <div className="mt-4">
              <EntryText entry={apspace} />
            </div>
          </article>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 lg:mt-12">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
          >
            All projects &amp; case studies
          </Link>
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-muted underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-accent"
          >
            GitHub profile
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
