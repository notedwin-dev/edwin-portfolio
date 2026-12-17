"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Archive,
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Github,
  MessagesSquare,
  Mic,
  Users,
  Wallet,
} from "lucide-react"
import Link from "next/link"
import {
  caseStudyProjects,
  communityProjects,
  featuredProjects,
  type PortfolioProject,
  type ProjectLink,
  type ProjectStatusKind,
} from "@/lib/featured-projects"

const projectIcons: Record<string, ComponentType<{ className?: string }>> = {
  zenfinance: Wallet,
  aimis: Mic,
  devoverflow: MessagesSquare,
  "sudu-ai": Briefcase,
  "miss-valentina": Bot,
  apspace: Users,
}

const statusStyles: Record<ProjectStatusKind, string> = {
  live: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  repo: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  professional: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  archived: "border-gray-600 bg-gray-800/80 text-gray-300",
}

const statusIcons: Record<ProjectStatusKind, ComponentType<{ className?: string }>> = {
  live: CheckCircle2,
  repo: Github,
  professional: Briefcase,
  archived: Archive,
}

function ProjectLinks({ project, heading }: { project: PortfolioProject; heading: string }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
      {project.links.map((link) => (
        <ProjectLinkButton
          key={`${project.id}-${link.href}`}
          projectTitle={project.title}
          heading={heading}
          link={link}
        />
      ))}
    </div>
  )
}

function ProjectLinkButton({
  projectTitle,
  heading,
  link,
}: {
  projectTitle: string
  heading: string
  link: ProjectLink
}) {
  const baseClass =
    "inline-flex min-h-[44px] w-full max-w-full items-center justify-center gap-2 whitespace-normal rounded-md border border-gray-600 bg-transparent px-3 py-2 text-center text-sm font-medium leading-snug text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 sm:w-auto sm:justify-start sm:text-left"

  if (link.kind === "case-study") {
    return (
      <Link
        href={link.href}
        className={baseClass}
        aria-label={`${link.label} — ${projectTitle}`}
      >
        {link.label}
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Link>
    )
  }

  const Icon = link.kind === "repo" ? Github : ExternalLink

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={baseClass}
      aria-label={`${link.label} for ${projectTitle} (${heading}, opens in a new tab)`}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {link.label}
    </a>
  )
}

function StatusBadge({ status }: { status: PortfolioProject["status"] }) {
  const StatusIcon = statusIcons[status.kind]
  return (
    <Badge
      variant="outline"
      className={`max-w-full gap-1.5 whitespace-normal py-1 text-left text-xs font-medium leading-snug ${statusStyles[status.kind]}`}
    >
      <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status.label}</span>
    </Badge>
  )
}

function ProjectCard({
  project,
  heading,
  titleAs,
}: {
  project: PortfolioProject
  heading: string
  titleAs: "h3" | "h4"
}) {
  const Icon = projectIcons[project.id] ?? Briefcase
  const TitleTag = titleAs

  return (
    <Card className="flex h-full flex-col bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-all duration-300 overflow-hidden">
      <CardContent className="flex h-full flex-col p-5 sm:p-6">
        <div className="mb-4 space-y-3">
          <div className="flex items-start gap-3.5">
            <div className="shrink-0 rounded-lg bg-gray-800 p-2.5 text-white">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1 pt-1.5">
              <TitleTag className="break-words text-xl font-bold leading-tight text-white">{project.title}</TitleTag>
            </div>
          </div>
          <StatusBadge status={project.status} />
        </div>

        <p className="mb-4 text-gray-300 leading-relaxed">{project.purpose}</p>

        <p className="mb-4 text-sm leading-relaxed text-gray-400">
          <span className="font-semibold text-gray-200">Role: </span>
          {project.role}
        </p>

        <div className="mb-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
            Key technical choices
          </p>
          <ul className="space-y-2">
            {project.technicalChoices.map((choice) => (
              <li key={choice} className="flex items-start text-sm leading-relaxed text-gray-300">
                <span className="mr-2 text-gray-400" aria-hidden="true">
                  •
                </span>
                <span>{choice}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
            Stack
          </p>
          <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
            {project.stack.map((tech) => (
              <li key={tech}>
                <Badge
                  variant="secondary"
                  className="bg-gray-800 text-gray-300 hover:bg-gray-700 text-xs"
                >
                  {tech}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto border-t border-gray-800/80 pt-4">
          <ProjectLinks project={project} heading={heading} />
        </div>
      </CardContent>
    </Card>
  )
}

export function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section ref={sectionRef} id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-center text-gray-400 leading-relaxed">
            Independent projects I designed and built, with working demos and public source code
            where available.
          </p>
          <div className="mb-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm px-1 py-2 text-gray-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Explore projects &amp; case studies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="https://github.com/notedwin-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm px-1 py-2 text-gray-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              aria-label="Edwin Ng's GitHub profile (opens in a new tab)"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub profile
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                heading="Featured Projects"
                titleAs="h3"
              />
            ))}
          </div>

          <div className="mt-20">
            <h3 className="text-2xl sm:text-3xl font-bold text-center mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Case Studies: Professional &amp; Legacy Work
            </h3>
            <p className="mx-auto mb-10 max-w-2xl text-center text-gray-400 leading-relaxed">
              Substantial company and client work, documented as case studies. Source code is
              private, and each case study explains the current status.
            </p>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {caseStudyProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  heading="Case Studies: Professional & Legacy Work"
                  titleAs="h4"
                />
              ))}
            </div>
          </div>

          <div className="mt-20">
            <h3 className="text-2xl sm:text-3xl font-bold text-center mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Community &amp; Open Source
            </h3>
            <p className="mx-auto mb-10 max-w-2xl text-center text-gray-400 leading-relaxed">
              Student-focused tooling shared publicly for others to self-host or learn from.
            </p>
            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-8">
              {communityProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  heading="Community & Open Source"
                  titleAs="h4"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
