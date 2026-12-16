import Link from "next/link";
import {
  Archive,
  ArrowLeft,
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
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
import { cn } from "@/lib/utils";
import {
  getCaseStudy,
  type CaseStudy,
  type ContentSection,
  type ResourceLink,
} from "@/lib/case-studies";

const CONTACT_EMAIL = "hi@notedwin.dev";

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
        <blockquote className="rounded-xl border border-gray-800 border-l-2 border-l-gray-400 bg-gray-900/60 p-5 sm:p-6">
          <p className="text-base leading-relaxed text-gray-100 italic sm:text-lg">
            “{section.quote.text}”
          </p>
          {section.quote.attribution && (
            <footer className="mt-3 text-sm text-gray-400">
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
                className="mt-1 h-4 w-4 shrink-0 text-gray-500"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {section.items && (
        <div className="space-y-4">
          {section.items.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-800 bg-gray-900/50 p-5"
            >
              <h3 className="mb-2 text-lg font-semibold text-white">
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
        <p className="rounded-xl border border-gray-800 bg-gray-900/40 p-4 text-sm leading-relaxed text-gray-400">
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
      aria-labelledby={`${section.id}-heading`}
      className="scroll-mt-24 space-y-4"
    >
      <h2
        id={`${section.id}-heading`}
        className="text-2xl font-bold text-white"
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
  ];

  const relatedStudies = study.related
    .map((slug) => getCaseStudy(slug))
    .filter((related): related is CaseStudy => Boolean(related));

  const StatusIcon =
    study.statusTone === "archived"
      ? Archive
      : study.statusTone === "public"
        ? Globe
        : Lock;
  const SourceIcon = study.statusTone === "public" ? Globe : Lock;

  return (
    <div className="min-h-screen bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to content
      </a>

      <main id="main-content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-white"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/projects"
                className="transition-colors hover:text-white"
              >
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-gray-200">
              {study.name}
            </li>
          </ol>
        </nav>

        <article>
          <header className="border-b border-gray-800 pb-10">
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className={cn("font-semibold", statusToneClasses[study.statusTone])}
              >
                {study.statusLabel}
              </Badge>
              <Badge
                variant="outline"
                className="border-gray-700 bg-gray-900 text-gray-300"
              >
                Source access: {study.sourceLabel}
              </Badge>
            </div>

            <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {study.title}
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-gray-300">
              {study.summary}
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-gray-800 bg-gray-900/50 p-5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  Role
                </dt>
                <dd className="text-sm leading-relaxed text-gray-200">
                  {study.role}
                </dd>
              </div>
              <div>
                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Dates
                </dt>
                <dd className="text-sm leading-relaxed text-gray-200">
                  {study.dates}
                  {study.location ? (
                    <span className="block text-gray-400">{study.location}</span>
                  ) : null}
                </dd>
              </div>
              <div>
                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  Status
                </dt>
                <dd className="text-sm leading-relaxed text-gray-200">
                  {study.statusLabel}
                </dd>
              </div>
              <div>
                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <SourceIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  Source access
                </dt>
                <dd className="text-sm leading-relaxed text-gray-200">
                  {study.sourceLabel}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {study.links.map((link) => (
                <ResourceAnchor
                  key={link.href}
                  link={link}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "justify-start border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
                  )}
                />
              ))}
              <Link
                href="/#contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "justify-start border-gray-700 bg-gray-900 text-gray-100 hover:bg-gray-800 hover:text-white"
                )}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Edwin about this work
              </Link>
            </div>

            {study.statusTone === "archived" && (
              <p className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-100">
                <strong className="font-semibold">Archived project:</strong>{" "}
                the bot is currently offline and no longer maintained. The
                source repository is private, and no live demo or public
                repository exists for this project.
              </p>
            )}
          </header>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
            <aside className="lg:sticky lg:top-8 lg:self-start">
              <nav aria-label="On this page">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  On this page
                </p>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 lg:flex-col">
                  {tocItems.map((item) => (
                    <li key={item.id} className="lg:border-l lg:border-gray-800">
                      <a
                        href={`#${item.id}`}
                        className="block py-1 text-sm text-gray-400 transition-colors hover:text-white lg:pl-4"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="min-w-0 space-y-12">
              <section
                id={study.overview.id}
                aria-labelledby={`${study.overview.id}-heading`}
                className="scroll-mt-24 space-y-4"
              >
                <h2
                  id={`${study.overview.id}-heading`}
                  className="text-2xl font-bold text-white"
                >
                  {study.overview.heading}
                </h2>
                <SectionBody section={study.overview} />
              </section>

              {study.metrics && (
                <section
                  id="outcomes-snapshot"
                  aria-labelledby="outcomes-snapshot-heading"
                  className="scroll-mt-24 space-y-4"
                >
                  <h2
                    id="outcomes-snapshot-heading"
                    className="text-2xl font-bold text-white"
                  >
                    Outcome snapshot
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {study.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-gray-800 bg-gray-900/50 p-5"
                      >
                        <p className="text-2xl font-bold text-white sm:text-3xl">
                          {metric.value}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-gray-300">
                          {metric.label}
                        </p>
                        <p className="mt-3 text-xs font-medium uppercase tracking-wide text-gray-500">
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
                  aria-labelledby="timeline-heading"
                  className="scroll-mt-24 space-y-4"
                >
                  <h2
                    id="timeline-heading"
                    className="text-2xl font-bold text-white"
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
                        className="rounded-xl border border-gray-800 bg-gray-900/50 p-5"
                      >
                        <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <h3 className="text-lg font-semibold text-white">
                            {entry.role}
                          </h3>
                          <p className="text-sm text-gray-400">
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
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-500"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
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
                aria-labelledby="contributions-heading"
                className="scroll-mt-24 space-y-4"
              >
                <h2
                  id="contributions-heading"
                  className="text-2xl font-bold text-white"
                >
                  {study.contributions.heading}
                </h2>
                {study.contributions.intro && (
                  <p className="text-base leading-relaxed text-gray-300">
                    {study.contributions.intro}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
                    <h3 className="mb-3 text-lg font-semibold text-white">
                      {study.contributions.individual.label}
                    </h3>
                    <ul className="space-y-3">
                      {study.contributions.individual.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-gray-300 sm:text-base"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-gray-500"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
                    <h3 className="mb-3 text-lg font-semibold text-white">
                      {study.contributions.team.label}
                    </h3>
                    <ul className="space-y-3">
                      {study.contributions.team.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-gray-300 sm:text-base"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-500"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              <section
                id="stack"
                aria-labelledby="stack-heading"
                className="scroll-mt-24 space-y-4"
              >
                <h2
                  id="stack-heading"
                  className="text-2xl font-bold text-white"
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
                aria-labelledby={`${study.status.id}-heading`}
                className="scroll-mt-24 space-y-4"
              >
                <h2
                  id={`${study.status.id}-heading`}
                  className="text-2xl font-bold text-white"
                >
                  {study.status.heading}
                </h2>
                <div
                  className={cn(
                    "rounded-xl border p-5",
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
                <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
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
                aria-labelledby="links-heading"
                className="scroll-mt-24 space-y-4"
              >
                <h2
                  id="links-heading"
                  className="text-2xl font-bold text-white"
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
                        className="inline-flex items-center gap-2 break-words text-sm font-semibold text-white underline decoration-gray-600 underline-offset-4 transition-colors hover:text-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 sm:text-base"
                      />
                      {link.description && (
                        <p className="mt-1 text-sm text-gray-400">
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
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {relatedStudies.map((related) => (
                        <li key={related.slug}>
                          <Link
                            href={`/projects/${related.slug}`}
                            className="group block h-full rounded-xl border border-gray-800 bg-gray-900/50 p-5 transition-colors hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                          >
                            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                              {related.category}
                            </span>
                            <span className="mb-2 block text-lg font-semibold text-white group-hover:text-gray-200">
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
                    className="font-medium text-gray-200 underline decoration-gray-600 underline-offset-4 transition-colors hover:text-white"
                  >
                    Browse all projects and case studies
                  </Link>
                </p>
              </section>

              <section
                aria-labelledby="discuss-heading"
                className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6"
              >
                <h2
                  id="discuss-heading"
                  className="mb-2 text-xl font-bold text-white"
                >
                  Discuss this work
                </h2>
                <p className="mb-5 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
                  Have a question about this case study, or working on something
                  similar? Get in touch through the contact form or email.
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
                </div>
              </section>

              <details
                id="sources"
                className="group scroll-mt-24 rounded-xl border border-gray-800 bg-gray-900/40 p-4"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-md text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400">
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

        <div className="mt-12 border-t border-gray-800 pt-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects and case studies
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
