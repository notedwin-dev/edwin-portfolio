import Link from "next/link";
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  FileText,
  Globe,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { ArchitectureFlowDiagram } from "@/components/architecture-flow";
import { CaseStudyBackToTop } from "@/components/case-study-back-to-top";
import { CaseStudyMobileContents } from "@/components/case-study-mobile-contents";
import { InnerSiteHeader } from "@/components/inner-site-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
import { cn } from "@/lib/utils";
import {
  caseStudies,
  getCaseStudy,
  type CaseStudy,
  type ContentSection,
  type ResourceLink,
} from "@/lib/case-studies";

const CONTACT_EMAIL = "hi@notedwin.dev";

// Section scroll offsets are handled once by the scroll-padding-top override
// for [data-case-study-page] in app/globals.css.
const SECTION_SCROLL_CLASS = "outline-none";

const statusToneClasses: Record<CaseStudy["statusTone"], string> = {
  private: "border-sky-500/40 bg-sky-500/10 text-sky-200",
  archived: "border-amber-500/40 bg-amber-500/10 text-amber-200",
  public: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
};

function isExternalLink(link: ResourceLink) {
  return link.kind === "external";
}

function ResourceAnchor({
  link,
  className,
}: {
  link: ResourceLink;
  className?: string;
}) {
  if (link.kind === "internal") {
    return (
      <Link href={link.href} className={className}>
        <span>{link.label}</span>
      </Link>
    );
  }

  const external = isExternalLink(link);
  return (
    <a
      href={link.href}
      {...(external || link.kind === "download"
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={className}
    >
      {link.kind === "download" ? (
        <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : external ? (
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{link.label}</span>
      {(external || link.kind === "download") && (
        <span className="sr-only"> (opens in new tab)</span>
      )}
    </a>
  );
}

function SectionBody({ section }: { section: ContentSection }) {
  return (
    <>
      {section.paragraphs?.map((paragraph) => (
        <p
          key={paragraph}
          className="text-base leading-relaxed text-gray-300"
        >
          {paragraph}
        </p>
      ))}

      {section.quote && (
        <blockquote className="rounded-xl border border-gray-800 border-l-2 border-l-gray-400 bg-gray-900/60 p-4 sm:p-6">
          <p className="text-base leading-relaxed text-gray-100 italic sm:text-lg">
            “{section.quote.text}”
          </p>
          {section.quote.attribution && (
            <footer className="mt-3 text-xs text-gray-400 sm:text-sm">
              — {section.quote.attribution}
            </footer>
          )}
        </blockquote>
      )}

      {section.bullets && (
        <ul className="space-y-3">
          {section.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-3 text-base leading-relaxed text-gray-300"
            >
              <CheckCircle2
                className="mt-1 h-4 w-4 shrink-0 text-gray-400"
                aria-hidden="true"
              />
              <span className="min-w-0">{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {section.items && (
        <div className="space-y-4">
          {section.items.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 sm:p-5"
            >
              <h3 className="mb-2 text-base font-semibold text-white sm:text-lg">
                {item.title}
              </h3>
              <p className="text-base leading-relaxed text-gray-300">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      )}

      {section.note && (
        <p className="rounded-xl border border-gray-800 bg-gray-900/40 p-4 text-sm leading-relaxed text-gray-300">
          {section.note}
        </p>
      )}
    </>
  );
}

function ContentBlock({
  section,
  studyName,
}: {
  section: ContentSection;
  studyName: string;
}) {
  return (
    <section
      id={section.id}
      tabIndex={-1}
      aria-labelledby={`${section.id}-heading`}
      className={cn(SECTION_SCROLL_CLASS, "space-y-4")}
    >
      <h2
        id={`${section.id}-heading`}
        className="text-xl font-bold tracking-tight text-white sm:text-2xl"
      >
        {section.heading}
      </h2>
      {section.architectureFlow && (
        <ArchitectureFlowDiagram
          flow={section.architectureFlow}
          studyName={studyName}
        />
      )}
      <SectionBody section={section} />
    </section>
  );
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const tocItems = [
    { id: study.overview.id, label: "Overview & problem" },
    ...(study.metrics ? [{ id: "outcomes-snapshot", label: "Outcome snapshot" }] : []),
    ...(study.timeline
      ? [{ id: "timeline", label: study.timeline.heading }]
      : []),
    { id: "contributions", label: "Contributions & context" },
    { id: "stack", label: "Technology stack" },
    ...study.sections.map((section) => ({
      id: section.id,
      label: section.heading,
    })),
    { id: study.status.id, label: "Current status" },
    { id: "links", label: "Links & related work" },
    { id: "sources", label: "Sources & disclosure" },
  ];

  const relatedStudies = study.related
    .map((slug) => getCaseStudy(slug))
    .filter((related): related is CaseStudy => Boolean(related));

  const studyIndex = caseStudies.findIndex((item) => item.slug === study.slug);
  const previousStudy =
    caseStudies.length > 1 && studyIndex >= 0
      ? caseStudies[(studyIndex - 1 + caseStudies.length) % caseStudies.length]
      : undefined;
  const nextStudy =
    caseStudies.length > 1 && studyIndex >= 0
      ? caseStudies[(studyIndex + 1) % caseStudies.length]
      : undefined;

  const statusMentionsSource = study.statusLabel
    .toLowerCase()
    .includes(study.sourceLabel.toLowerCase());

  const metricCount = study.metrics?.length ?? 0;
  const metricsGridClass =
    metricCount <= 1
      ? "grid-cols-1"
      : metricCount === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : metricCount === 3
          ? "grid-cols-1 sm:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2";
  const metricValueClass =
    metricCount === 3
      ? "text-2xl lg:text-3xl"
      : "text-2xl sm:text-3xl";

  const StatusIcon =
    study.statusTone === "archived"
      ? Archive
      : study.statusTone === "public"
        ? Globe
        : Lock;

  return (
    <div data-case-study-page className="min-h-screen bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to content
      </a>

      <InnerSiteHeader active="projects" />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-6xl px-4 pb-12 pt-6 focus:outline-none sm:px-6 sm:pb-16 sm:pt-10 lg:px-8"
      >
        <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-400">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-11 min-w-11 items-center transition-colors hover:text-white"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center transition-colors hover:text-white"
              >
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li
              aria-current="page"
              className="inline-flex min-h-11 items-center text-gray-200"
            >
              {study.name}
            </li>
          </ol>
        </nav>

        <article>
          <header className="border-b border-gray-800 pb-8 sm:pb-10">
            <div className="mb-5 flex flex-wrap items-center gap-2 sm:mb-6">
              <Badge
                variant="outline"
                className={cn("font-semibold", statusToneClasses[study.statusTone])}
              >
                {study.statusLabel}
              </Badge>
              {!statusMentionsSource && (
                <Badge
                  variant="outline"
                  className="border-gray-700 bg-gray-900 text-gray-300"
                >
                  Source access: {study.sourceLabel}
                </Badge>
              )}
            </div>

            <h1 className="mb-3 text-[1.75rem] font-bold leading-tight tracking-tight text-white sm:mb-4 sm:text-4xl lg:text-5xl">
              {study.title}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-gray-300 sm:text-lg">
              {study.summary}
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-3.5 rounded-xl border border-gray-800 bg-gray-900/50 p-4 sm:mt-8 sm:grid-cols-2 sm:gap-4 sm:p-5">
              <div>
                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  Role
                </dt>
                <dd className="text-sm leading-relaxed text-gray-200">
                  {study.role}
                </dd>
              </div>
              <div>
                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Dates
                </dt>
                <dd className="text-sm leading-relaxed text-gray-200">
                  {study.dates}
                  {study.location ? (
                    <span className="block text-gray-300">{study.location}</span>
                  ) : null}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
              {study.links.map((link) => (
                <ResourceAnchor
                  key={link.href}
                  link={link}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-auto min-h-11 w-full justify-start whitespace-normal border-gray-600 bg-transparent px-4 py-2 text-left leading-snug text-white hover:bg-white hover:text-black sm:w-auto"
                  )}
                />
              ))}
              <Link
                href="/#contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "h-auto min-h-11 w-full justify-start whitespace-normal border-gray-700 bg-gray-900 px-4 py-2 text-left leading-snug text-gray-100 hover:bg-gray-800 hover:text-white sm:w-auto"
                )}
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                Contact Edwin about this work
              </Link>
            </div>

            {study.statusTone === "archived" && (
              <p className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-100 sm:mt-6">
                <strong className="font-semibold">Archived project:</strong>{" "}
                the bot is offline and no longer maintained. The source is
                private, and there is no live demo or public repository.
              </p>
            )}
          </header>

          <CaseStudyMobileContents items={tocItems} studyName={study.name} />

          <div className="mt-6 grid grid-cols-1 gap-8 sm:mt-8 lg:mt-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
            <aside className="hidden lg:sticky lg:top-20 lg:block lg:self-start">
              <nav aria-label="On this page">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  On this page
                </p>
                <ul className="flex flex-col gap-0.5">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="flex min-h-11 items-center rounded-r-md border-l border-gray-800 py-1.5 pl-4 text-sm leading-snug text-gray-300 transition-colors hover:border-gray-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="min-w-0 space-y-10 sm:space-y-12">
              <section
                id={study.overview.id}
                tabIndex={-1}
                aria-labelledby={`${study.overview.id}-heading`}
                className={cn(SECTION_SCROLL_CLASS, "space-y-4")}
              >
                <h2
                  id={`${study.overview.id}-heading`}
                  className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  {study.overview.heading}
                </h2>
                <SectionBody section={study.overview} />
              </section>

              {study.metrics && (
                <section
                  id="outcomes-snapshot"
                  tabIndex={-1}
                  aria-labelledby="outcomes-snapshot-heading"
                  className={cn(SECTION_SCROLL_CLASS, "space-y-4")}
                >
                  <h2
                    id="outcomes-snapshot-heading"
                    className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                  >
                    Outcome snapshot
                  </h2>
                  <div className={cn("grid gap-3 sm:gap-4", metricsGridClass)}>
                    {study.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex min-w-0 flex-col rounded-xl border border-gray-800 bg-gray-900/50 p-4 sm:p-5"
                      >
                        <p
                          className={cn(
                            "break-words font-bold leading-tight tracking-tight text-white text-balance",
                            metricValueClass
                          )}
                        >
                          {metric.value}
                        </p>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-gray-300 sm:mt-2 sm:text-sm">
                          {metric.label}
                        </p>
                        <p className="mt-auto pt-2.5 text-[11px] font-medium uppercase leading-snug tracking-wide text-gray-400 sm:pt-3 sm:text-xs">
                          {metric.attribution}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {study.timeline && (
                <section
                  id="timeline"
                  tabIndex={-1}
                  aria-labelledby="timeline-heading"
                  className={cn(SECTION_SCROLL_CLASS, "space-y-4")}
                >
                  <h2
                    id="timeline-heading"
                    className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                  >
                    {study.timeline.heading}
                  </h2>
                  {study.timeline.intro && (
                    <p className="text-base leading-relaxed text-gray-300">
                      {study.timeline.intro}
                    </p>
                  )}
                  <ol className="space-y-4">
                    {study.timeline.entries.map((entry) => (
                      <li
                        key={`${entry.role}-${entry.dates}`}
                        className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 sm:p-5"
                      >
                        <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <h3 className="text-base font-semibold leading-snug text-white sm:text-lg">
                            {entry.role}
                          </h3>
                          <p className="text-xs text-gray-400 sm:text-sm">
                            {entry.dates}
                            {entry.location ? ` · ${entry.location}` : ""}
                          </p>
                        </div>
                        <ul className="space-y-2">
                          {entry.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 text-sm leading-relaxed text-gray-300 sm:text-base"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400"
                                aria-hidden="true"
                              />
                              <span className="min-w-0">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              <section
                id="contributions"
                tabIndex={-1}
                aria-labelledby="contributions-heading"
                className={cn(SECTION_SCROLL_CLASS, "space-y-4")}
              >
                <h2
                  id="contributions-heading"
                  className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  {study.contributions.heading}
                </h2>
                {study.contributions.intro && (
                  <p className="text-base leading-relaxed text-gray-300">
                    {study.contributions.intro}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 sm:p-5">
                    <h3 className="mb-3 text-base font-semibold leading-snug text-white sm:text-lg">
                      {study.contributions.individual.label}
                    </h3>
                    <ul className="space-y-3">
                      {study.contributions.individual.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-gray-300 sm:text-base"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-gray-400"
                            aria-hidden="true"
                          />
                          <span className="min-w-0">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 sm:p-5">
                    <h3 className="mb-3 text-base font-semibold leading-snug text-white sm:text-lg">
                      {study.contributions.team.label}
                    </h3>
                    <ul className="space-y-3">
                      {study.contributions.team.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-gray-300 sm:text-base"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400"
                            aria-hidden="true"
                          />
                          <span className="min-w-0">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              <section
                id="stack"
                tabIndex={-1}
                aria-labelledby="stack-heading"
                className={cn(SECTION_SCROLL_CLASS, "space-y-4")}
              >
                <h2
                  id="stack-heading"
                  className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  Technology stack
                </h2>
                <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                  {study.technologies.map((technology) => (
                    <li key={technology}>
                      <Badge
                        variant="secondary"
                        className="bg-gray-800 px-3 py-1 text-xs text-gray-200"
                      >
                        {technology}
                      </Badge>
                    </li>
                  ))}
                </ul>
                {study.techNote && (
                  <p className="text-sm leading-relaxed text-gray-400">
                    {study.techNote}
                  </p>
                )}
              </section>

              {study.sections.map((section) => (
                <ContentBlock
                  key={section.id}
                  section={section}
                  studyName={study.name}
                />
              ))}

              <section
                id={study.status.id}
                tabIndex={-1}
                aria-labelledby={`${study.status.id}-heading`}
                className={cn(SECTION_SCROLL_CLASS, "space-y-4")}
              >
                <h2
                  id={`${study.status.id}-heading`}
                  className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  {study.status.heading}
                </h2>
                <div
                  className={cn(
                    "rounded-xl border p-4 sm:p-5",
                    study.statusTone === "archived"
                      ? "border-amber-500/30 bg-amber-500/10"
                      : study.statusTone === "public"
                        ? "border-emerald-500/30 bg-emerald-500/10"
                        : "border-sky-500/30 bg-sky-500/10"
                  )}
                >
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-white">
                    <StatusIcon className="h-4 w-4" aria-hidden="true" />
                    {study.statusLabel}
                  </p>
                  {study.status.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-2 text-sm leading-relaxed text-gray-200 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 sm:gap-4">
                  <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4">
                    <dt className="font-semibold text-white">Status</dt>
                    <dd className="mt-1 leading-relaxed text-gray-300">
                      {study.statusDetail}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4">
                    <dt className="font-semibold text-white">
                      Source access
                    </dt>
                    <dd className="mt-1 leading-relaxed text-gray-300">
                      {study.sourceLabel} — {study.sourceDetail}
                    </dd>
                  </div>
                </dl>
              </section>

              <section
                id="links"
                tabIndex={-1}
                aria-labelledby="links-heading"
                className={cn(SECTION_SCROLL_CLASS, "space-y-4")}
              >
                <h2
                  id="links-heading"
                  className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  Links &amp; related work
                </h2>

                <ul className="space-y-3">
                  {study.links.map((link) => (
                    <li
                      key={link.href}
                      className="rounded-xl border border-gray-800 bg-gray-900/50 p-4"
                    >
                      <ResourceAnchor
                        link={link}
                        className="inline-flex min-h-11 items-center gap-2 break-words py-1 text-sm font-semibold text-white underline decoration-gray-600 underline-offset-4 transition-colors hover:text-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 sm:text-base"
                      />
                      {link.description && (
                        <p className="mt-1 text-sm leading-relaxed text-gray-400">
                          {link.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>

                {relatedStudies.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white">
                      Related case studies
                    </h3>
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                      {relatedStudies.map((related) => (
                        <li key={related.slug}>
                          <Link
                            href={`/projects/${related.slug}`}
                            className="group block h-full rounded-xl border border-gray-800 bg-gray-900/50 p-4 transition-colors hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 sm:p-5"
                          >
                            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-400 sm:text-xs">
                              {related.category}
                            </span>
                            <span className="mb-2 block min-h-11 content-center text-base font-semibold text-white group-hover:text-gray-200 sm:text-lg">
                              {related.name}
                            </span>
                            <span className="block text-sm leading-relaxed text-gray-400">
                              {related.summary}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="text-sm text-gray-400">
                  <Link
                    href="/projects"
                    className="inline-flex min-h-11 items-center font-medium text-gray-200 underline decoration-gray-600 underline-offset-4 transition-colors hover:text-white"
                  >
                    Browse all projects and case studies
                  </Link>
                </p>
              </section>

              <section
                aria-labelledby="discuss-heading"
                className="rounded-2xl border border-gray-800 bg-gray-900/50 p-5 sm:p-6"
              >
                <h2
                  id="discuss-heading"
                  className="mb-2 text-lg font-bold tracking-tight text-white sm:text-xl"
                >
                  Discuss this work
                </h2>
                <p className="mb-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:mb-5 sm:text-base">
                  Have a question about this case study, or working on something
                  similar? Get in touch through the contact form or email.
                </p>
                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                  <Link
                    href="/#contact"
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "min-h-11 w-full justify-center bg-white px-4 text-black hover:bg-gray-200 sm:w-auto"
                    )}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Contact form
                  </Link>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "min-h-11 w-full justify-center border-gray-600 bg-transparent px-4 text-white hover:bg-white hover:text-black sm:w-auto"
                    )}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email {CONTACT_EMAIL}
                  </a>
                </div>
              </section>

              <details
                id="sources"
                tabIndex={-1}
                className={cn(
                  SECTION_SCROLL_CLASS,
                  "group rounded-xl border border-gray-800 bg-gray-900/40 p-4"
                )}
              >
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-md text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400">
                  Sources &amp; disclosure
                  <span
                    className="text-sm font-normal text-gray-400 group-open:hidden"
                    aria-hidden="true"
                  >
                    Show
                  </span>
                  <span
                    className="hidden text-sm font-normal text-gray-400 group-open:inline"
                    aria-hidden="true"
                  >
                    Hide
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-gray-800 pt-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
                    Public sources used
                  </h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-300">
                    {study.sources.map((source) => (
                      <li key={source}>{source}</li>
                    ))}
                  </ul>
                  <h3 className="pt-1 text-sm font-semibold uppercase tracking-wide text-gray-400">
                    Disclosure
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-300">
                    {study.disclosure}
                  </p>
                </div>
              </details>
            </div>
          </div>
        </article>

        <div className="mt-10 border-t border-gray-800 pt-6 sm:mt-12 sm:pt-8">
          {(previousStudy || nextStudy) && (
            <nav aria-label="More case studies" className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {previousStudy && (
                <Link
                  href={`/projects/${previousStudy.slug}`}
                  className="group flex min-h-11 h-full flex-col gap-1.5 rounded-xl border border-gray-800 bg-gray-900/50 p-4 transition-colors hover:border-gray-700 hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 sm:p-5"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Previous case study
                  </span>
                  <span className="text-base font-semibold text-white group-hover:text-gray-200 sm:text-lg">
                    {previousStudy.name}
                  </span>
                  <span className="line-clamp-2 text-sm leading-relaxed text-gray-400">
                    {previousStudy.summary}
                  </span>
                </Link>
              )}
              {nextStudy && (
                <Link
                  href={`/projects/${nextStudy.slug}`}
                  className="group flex min-h-11 h-full flex-col gap-1.5 rounded-xl border border-gray-800 bg-gray-900/50 p-4 transition-colors hover:border-gray-700 hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 sm:p-5 sm:col-start-2 sm:items-end sm:text-right"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Next case study
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                  <span className="text-base font-semibold text-white group-hover:text-gray-200 sm:text-lg">
                    {nextStudy.name}
                  </span>
                  <span className="line-clamp-2 text-sm leading-relaxed text-gray-400">
                    {nextStudy.summary}
                  </span>
                </Link>
              )}
            </nav>
          )}

          <div className={cn(previousStudy || nextStudy ? "mt-5" : "")}>
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to projects and case studies
            </Link>
          </div>
        </div>
      </main>

      <CaseStudyBackToTop />
      <SiteFooter />
    </div>
  );
}
