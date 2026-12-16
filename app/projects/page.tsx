import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Archive,
  BookOpen,
  Calendar,
  FileText,
  Github,
  Globe,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { GitHubRepoBrowser } from "@/components/github-repo-browser";
import { SiteFooter } from "@/components/site-footer";
import { cn } from "@/lib/utils";
import {
  caseStudies,
  GITHUB_PROFILE_URL,
  type CaseStudy,
} from "@/lib/case-studies";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const CONTACT_EMAIL = "hi@notedwin.dev";
const APSPACE_REPO_URL =
  "https://github.com/notedwin-dev/ApSpace-Discord-Bot";

const PROJECTS_TITLE = "Projects & Case Studies | Edwin Ng (NotEdwin)";
const PROJECTS_DESCRIPTION =
  "Curated projects and case studies by Edwin Ng: ZenFinance, a privacy-first finance tracker with public source, SuDu.AI, an AI-powered ERP, and Miss Valentina, an archived Discord bot.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    absolute: PROJECTS_TITLE,
  },
  description: PROJECTS_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
  openGraph: {
    type: "website",
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    url: `${SITE_URL}/projects`,
    siteName: SITE_NAME,
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary",
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

const statusToneClasses: Record<CaseStudy["statusTone"], string> = {
  private: "border-sky-500/40 bg-sky-500/10 text-sky-200",
  archived: "border-amber-500/40 bg-amber-500/10 text-amber-200",
  public: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
};

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const StatusIcon =
    study.statusTone === "archived"
      ? Archive
      : study.statusTone === "public"
        ? Globe
        : Lock;
  const externalLinks = study.links.filter((link) => link.kind === "external");

  return (
    <article className="flex h-full flex-col rounded-2xl border border-gray-800 bg-gray-900/50 p-6 transition-colors hover:bg-gray-900/70 sm:p-7">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge
          variant="outline"
          className={cn("font-semibold", statusToneClasses[study.statusTone])}
        >
          <StatusIcon className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          {study.statusLabel}
        </Badge>
        <Badge
          variant="outline"
          className="border-gray-700 bg-gray-950/60 text-gray-300"
        >
          Source: {study.sourceLabel}
        </Badge>
      </div>

      <h3 className="mb-3 text-2xl font-bold text-white">
        <Link
          href={`/projects/${study.slug}`}
          className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
        >
          {study.name}
        </Link>
      </h3>

      <p className="mb-5 text-base leading-relaxed text-gray-300">
        {study.summary}
      </p>

      <dl className="mb-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            Role
          </dt>
          <dd className="mt-1 leading-relaxed text-gray-300">{study.role}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Dates
          </dt>
          <dd className="mt-1 leading-relaxed text-gray-300">
            {study.dates}
          </dd>
        </div>
      </dl>

      <ul className="mb-5 flex flex-wrap gap-2" aria-label={`Technologies used in ${study.name}`}>
        {study.technologies.slice(0, 7).map((technology) => (
          <li key={technology}>
            <Badge
              variant="secondary"
              className="bg-gray-800 text-xs text-gray-200"
            >
              {technology}
            </Badge>
          </li>
        ))}
        {study.technologies.length > 7 && (
          <li>
            <Badge
              variant="secondary"
              className="bg-gray-800 text-xs text-gray-400"
            >
              +{study.technologies.length - 7} more
            </Badge>
          </li>
        )}
      </ul>

      <p className="mb-6 text-sm leading-relaxed text-gray-400">
        {study.statusDetail}
      </p>

      <div className="mt-auto flex flex-col gap-3 border-t border-gray-800 pt-5 sm:flex-row sm:flex-wrap">
        <Link
          href={`/projects/${study.slug}`}
          className={cn(
            buttonVariants({ size: "sm" }),
            "h-auto min-h-11 whitespace-normal py-2 text-left leading-snug bg-white text-black hover:bg-gray-200"
          )}
        >
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          Read the {study.name} case study
        </Link>
        {externalLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-auto min-h-11 whitespace-normal py-2 text-left leading-snug border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
            )}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            {link.label}
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        ))}
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to content
      </a>

      <main
        id="main-content"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      >
        <nav aria-label="Breadcrumb" className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </nav>

        <header className="mb-14 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
            Edwin Ng — selected work
          </p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Projects &amp; Case Studies
          </h1>
          <p className="text-lg leading-relaxed text-gray-300">
            Curated write-ups of independent, professional, and archived
            projects, with clear labels for what is public, what is private,
            and what is no longer running. Each case study separates personal
            motivation and individual contributions from team or company
            context.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs text-gray-400">
            <span className="rounded-full border border-gray-800 bg-gray-900/60 px-3 py-1">
              Case studies: {caseStudies.length}
            </span>
            <span className="rounded-full border border-gray-800 bg-gray-900/60 px-3 py-1">
              Source access labelled on every project
            </span>
            <span className="rounded-full border border-gray-800 bg-gray-900/60 px-3 py-1">
              Public repositories linked separately
            </span>
          </div>
        </header>

        <section
          id="case-studies"
          aria-labelledby="case-studies-heading"
          className="scroll-mt-24"
        >
          <div className="mb-6 flex flex-col gap-2">
            <h2
              id="case-studies-heading"
              className="text-2xl font-bold text-white sm:text-3xl"
            >
              Case Studies
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-gray-400">
              In-depth looks at independent, professional, and legacy work.
              ZenFinance has public front-end and OAuth backend repositories,
              SuDu.AI&apos;s source is private company code, and Miss Valentina
              is archived, offline, and privately sourced.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </section>

        <section
          id="public-work"
          aria-labelledby="public-work-heading"
          className="mt-16 scroll-mt-24"
        >
          <div className="mb-6 flex flex-col gap-2">
            <h2
              id="public-work-heading"
              className="text-2xl font-bold text-white sm:text-3xl"
            >
              Community &amp; Public Work
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-gray-400">
              A public project with source available on GitHub, separate from
              the curated case studies above.
            </p>
          </div>

          <article className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6 sm:p-7">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
              >
                Public repository
              </Badge>
              <Badge
                variant="outline"
                className="border-gray-700 bg-gray-950/60 text-gray-300"
              >
                Community project
              </Badge>
            </div>
            <h3 className="mb-3 text-2xl font-bold text-white">
              ApSpace Discord Bot
            </h3>
            <p className="mb-4 max-w-3xl text-base leading-relaxed text-gray-300">
              A Discord bot integration for APU students to check their
              auto-scheduled timetables directly inside Discord servers. The
              repository is public, so the source can be reviewed on GitHub.
            </p>
            <ul
              className="mb-6 flex flex-wrap gap-2"
              aria-label="Technologies used in ApSpace Discord Bot"
            >
              {[
                "Node.js",
                "Discord.js",
                "API Integration",
                "Scheduling",
              ].map((technology) => (
                <li key={technology}>
                  <Badge
                    variant="secondary"
                    className="bg-gray-800 text-xs text-gray-200"
                  >
                    {technology}
                  </Badge>
                </li>
              ))}
            </ul>
            <a
              href={APSPACE_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "h-auto max-w-full whitespace-normal py-2 text-left leading-snug border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
              )}
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>
                View ApSpace Discord Bot repository on GitHub
                <span className="sr-only"> (opens in new tab)</span>
              </span>
            </a>
          </article>
        </section>

        <section
          id="github-repositories"
          aria-labelledby="github-repositories-heading"
          className="mt-16 scroll-mt-24"
        >
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <h2
                id="github-repositories-heading"
                className="text-2xl font-bold text-white sm:text-3xl"
              >
                Browse Public GitHub Repositories
              </h2>
              <p className="max-w-3xl text-base leading-relaxed text-gray-400">
                Secondary listing loaded live from GitHub. For the full
                profile and repository browser, visit GitHub directly.
              </p>
            </div>
            <a
              href={`${GITHUB_PROFILE_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "shrink-0 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
              )}
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Full GitHub profile
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>

          <GitHubRepoBrowser />
        </section>

        <section
          aria-labelledby="contact-cta-heading"
          className="mt-16 rounded-2xl border border-gray-800 bg-gray-900/50 p-6 sm:p-8"
        >
          <h2
            id="contact-cta-heading"
            className="mb-2 text-2xl font-bold text-white"
          >
            Have a role or project in mind?
          </h2>
          <p className="mb-5 max-w-2xl text-base leading-relaxed text-gray-300">
            I&apos;m happy to talk about full-stack development work, the case
            studies here, or anything in between.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/#contact"
              className={cn(
                buttonVariants({ size: "sm" }),
                "bg-white text-black hover:bg-gray-200"
              )}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact form
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
              )}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email {CONTACT_EMAIL}
            </a>
            <a
              href="/Edwin-Ng-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
              )}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              View resume (PDF)
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
