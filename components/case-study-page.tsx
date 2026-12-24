import Link from "next/link";
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Globe,
  Lock,
  Mail,
} from "lucide-react";
import { ArchitectureFlowDiagram } from "@/components/architecture-flow";
import { CaseStudyLightbox } from "@/components/case-study-lightbox";
import { ContentDemo } from "@/components/content-demo";
import { InlineText } from "@/components/inline-text";
import { CaseStudyBackToTop } from "@/components/case-study-back-to-top";
import { CaseStudyMobileContents } from "@/components/case-study-mobile-contents";
import {
  CaseStudyToc,
  type CaseStudyTocItem,
} from "@/components/case-study-toc";
import { ProjectMedia } from "@/components/project-media";
import { ProjectVideo } from "@/components/project-video";
import { TechStackList } from "@/components/tech-stack";
import { VisualSteps } from "@/components/visual-steps";
import { VisualContributions } from "@/components/visual-contributions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/utils";
import {
  getCaseStudyScreenshots,
  getScreenshotPreviewLabelForSrc,
  type CaseStudyScreenshot,
} from "@/lib/case-study-screenshots";
import {
  caseStudies,
  getCaseStudy,
  type CaseStudy,
  type ContentSection,
  type ResourceLink,
} from "@/lib/case-studies";
import {
  getProjectMedia,
  isProjectMediaKey,
  type ProjectMediaSet,
} from "@/lib/project-media";

const CONTACT_EMAIL = "hi@notedwin.dev";

// Section scroll offsets are handled once by the scroll-padding-top override
// for [data-case-study-page] in app/globals.css.
const SECTION_SCROLL_CLASS = "outline-none";
const SECTION_STACK_CLASS = "space-y-6 sm:space-y-7";
const H2_CLASS =
  "text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[34px] lg:text-[36px]";
const BODY_TEXT_CLASS = "text-[18px] leading-[1.7] text-ink/80";

const statusDotClasses: Record<CaseStudy["statusTone"], string> = {
  public: "bg-live",
  private: "bg-muted",
  archived: "bg-danger",
};

const statusBorderClasses: Record<CaseStudy["statusTone"], string> = {
  public: "border-live",
  private: "border-ink/30",
  archived: "border-danger",
};

const statusIconClasses: Record<CaseStudy["statusTone"], string> = {
  public: "text-live",
  private: "text-muted",
  archived: "text-danger",
};

function getStudyMedia(slug: string): ProjectMediaSet | null {
  return isProjectMediaKey(slug) ? getProjectMedia(slug) : null;
}

function formatMetricValue(value: string) {
  // Keep the arrow with the value before it so long deltas wrap after the
  // arrow ("1,012 →" / "2,887+") instead of leaving it alone on a line.
  return value.replace(" → ", "\u00a0→ ");
}

function getLinkIcon(link: ResourceLink) {
  if (link.kind === "download") return FileText;
  if (link.kind === "external") return ArrowUpRight;
  if (link.kind === "internal") return ArrowRight;
  return Mail;
}

function ResourceAnchor({
  link,
  variant = "secondary",
  className,
}: {
  link: ResourceLink;
  variant?: "primary" | "secondary" | "quiet" | "list";
  className?: string;
}) {
  const Icon = getLinkIcon(link);
  const opensInNewTab = link.kind === "external" || link.kind === "download";

  const classes = cn(
    "inline-flex min-h-11 items-center gap-2 rounded-lg text-[15px] font-medium leading-snug transition-colors",
    variant === "primary" &&
      "justify-center bg-ink px-5 py-2.5 text-surface hover:bg-accent",
    variant === "secondary" &&
      "justify-center border border-line bg-surface px-4 py-2.5 text-ink hover:border-ink/25 hover:bg-line/30",
    variant === "quiet" && "justify-center px-3 text-muted hover:text-accent",
    variant === "list" &&
      "px-0 text-[17px] text-ink underline decoration-ink/50 decoration-2 underline-offset-4 hover:text-accent hover:decoration-accent",
    className,
  );

  const content = (
    <>
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{link.label}</span>
      {opensInNewTab && <span className="sr-only"> (opens in new tab)</span>}
    </>
  );

  if (link.kind === "internal") {
    return (
      <Link href={link.href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={link.href}
      {...(opensInNewTab
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={classes}
    >
      {content}
    </a>
  );
}

function BulletList({
  items,
  className,
  textClassName = BODY_TEXT_CLASS,
}: {
  items: string[];
  className?: string;
  textClassName?: string;
}) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className="mt-[0.72em] h-1 w-1 shrink-0 rounded-full bg-accent/80"
            aria-hidden="true"
          />
          <span className={cn("min-w-0", textClassName)}>
            <InlineText text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function SectionBody({
  section,
  studySlug,
  screenshots,
}: {
  section: ContentSection;
  studySlug: string;
  screenshots: readonly CaseStudyScreenshot[];
}) {
  return (
    <>
      {section.paragraphs && section.paragraphs.length > 0 && (
        <div className="space-y-5">
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className={BODY_TEXT_CLASS}>
              {paragraph}
            </p>
          ))}
        </div>
      )}

      {section.quote && (
        <blockquote className="border-l-2 border-accent py-1 pl-5 sm:pl-7">
          <p className="text-[24px] font-medium leading-[1.3] tracking-[-0.015em] text-ink sm:text-[28px] lg:text-[30px]">
            “{section.quote.text}”
          </p>
          {section.quote.attribution && (
            <footer className="mt-4 text-[14px] leading-relaxed text-muted">
              {section.quote.attribution}
            </footer>
          )}
        </blockquote>
      )}

      {section.steps && <VisualSteps flow={section.steps} />}

      {section.bullets && section.bullets.length > 0 && (
        <BulletList items={section.bullets} />
      )}

      {section.items && section.items.length > 0 && (
        <div className="divide-y divide-line border-t border-line">
          {section.items.map((item) => (
            <div key={item.title} className="py-6 last:pb-0">
              <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[20px]">
                {item.title}
              </h3>
              <p className={cn("mt-2", BODY_TEXT_CLASS)}>{item.body}</p>
              {item.demo && (
                <ContentDemo
                  studySlug={studySlug}
                  demo={item.demo}
                  screenshots={screenshots}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {section.note && (
        <p className="border-l-2 border-accent/50 pl-5 text-[16px] leading-[1.7] text-muted sm:text-[17px]">
          {section.note}
        </p>
      )}
    </>
  );
}

function ContentBlock({
  section,
  studyName,
  studySlug,
  screenshots,
}: {
  section: ContentSection;
  studyName: string;
  studySlug: string;
  screenshots: readonly CaseStudyScreenshot[];
}) {
  return (
    <section
      id={section.id}
      tabIndex={-1}
      aria-labelledby={`${section.id}-heading`}
      className={cn(SECTION_SCROLL_CLASS, SECTION_STACK_CLASS)}
    >
      <h2 id={`${section.id}-heading`} className={H2_CLASS}>
        {section.heading}
      </h2>
      {section.architectureFlow && (
        <ArchitectureFlowDiagram
          flow={section.architectureFlow}
          studyName={studyName}
        />
      )}
      <SectionBody
        section={section}
        studySlug={studySlug}
        screenshots={screenshots}
      />
    </section>
  );
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const media = getStudyMedia(study.slug);
  const screenshots = getCaseStudyScreenshots(study, media);
  const gallery = media?.gallery ?? [];
  const video = media?.video;
  const hasGalleryMedia = gallery.length > 0 || Boolean(video);

  const tocItems: CaseStudyTocItem[] = [
    { id: study.overview.id, label: study.overview.heading },
    ...(hasGalleryMedia
      ? [{ id: "gallery", label: "Screenshots and prototype" }]
      : []),
    ...(study.metrics
      ? [{ id: "outcomes-snapshot", label: "Results" }]
      : []),
    ...(study.timeline
      ? [{ id: "timeline", label: study.timeline.heading }]
      : []),
    { id: "contributions", label: study.contributions.heading },
    { id: "stack", label: "Tech stack" },
    ...study.sections.map((section) => ({
      id: section.id,
      label: section.heading,
    })),
    { id: study.status.id, label: "Current status" },
    { id: "links", label: "Links and related work" },
    { id: "sources", label: "Sources and notes" },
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

  const hasLocation = Boolean(study.location);
  const metricCount = study.metrics?.length ?? 0;
  const metricsGridClass =
    metricCount === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";

  const StatusIcon =
    study.statusTone === "archived"
      ? Archive
      : study.statusTone === "public"
        ? Globe
        : Lock;

  return (
    <CaseStudyLightbox items={screenshots} studyName={study.name}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-ink focus:px-4 focus:text-[15px] focus:font-medium focus:text-surface"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none"
      >
        <article>
          <div className="site-container pt-5 sm:pt-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-1 text-[14px] text-muted">
                <li>
                  <Link
                    href="/"
                    className="inline-flex min-h-11 items-center rounded-lg px-2 transition-colors hover:text-ink"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="px-1 text-muted/60">
                  /
                </li>
                <li>
                  <Link
                    href="/projects"
                    className="inline-flex min-h-11 items-center rounded-lg px-2 transition-colors hover:text-ink"
                  >
                    Projects
                  </Link>
                </li>
                <li aria-hidden="true" className="px-1 text-muted/60">
                  /
                </li>
                <li
                  aria-current="page"
                  className="inline-flex min-h-11 items-center px-2 text-ink"
                >
                  {study.name}
                </li>
              </ol>
            </nav>

            <header className="mt-3 sm:mt-5">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-12">
                <div className="min-w-0 lg:col-span-7">
                  <p className="flex items-center gap-2.5 text-[14px] font-medium leading-snug text-ink/75">
                    <span
                      className={cn(
                        "h-2 w-2 shrink-0 rounded-full",
                        statusDotClasses[study.statusTone],
                      )}
                      aria-hidden="true"
                    />
                    <span>{study.statusLabel}</span>
                  </p>
                  <h1 className="mt-4 text-balance text-[clamp(2.5rem,5.5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink sm:mt-5">
                    {study.name}
                  </h1>
                  <p className="mt-5 max-w-[52ch] text-pretty text-[19px] leading-[1.55] text-muted sm:mt-6 sm:text-[21px]">
                    {study.summary}
                  </p>
                  <div className="mt-7 flex flex-col items-stretch gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    {study.links.map((link, index) => (
                      <ResourceAnchor
                        key={link.href}
                        link={link}
                        variant={index === 0 ? "primary" : "secondary"}
                        className="w-full sm:w-auto"
                      />
                    ))}
                    <Link
                      href="/#contact"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-[15px] font-medium text-muted underline decoration-muted/80 decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent sm:justify-start"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Email me about this work
                    </Link>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  {media && (
                    <ProjectMedia
                      asset={media.cover}
                      priority
                      aspectRatio="16 / 10"
                      sizes="(min-width: 1320px) 490px, (min-width: 1024px) 38vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
                      previewLabel={getScreenshotPreviewLabelForSrc(
                        screenshots,
                        media.cover.src,
                      )}
                    />
                  )}
                </div>
              </div>
            </header>
          </div>

          <div className="site-container mt-10 sm:mt-12">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-5 sm:py-6 md:grid-cols-12 md:gap-x-8">
              <div
                className={cn(
                  "min-w-0 col-span-2",
                  hasLocation ? "md:col-span-4" : "md:col-span-5",
                )}
              >
                <dt className="text-[13px] font-medium leading-snug text-muted">
                  Role
                </dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-ink/85">
                  {study.role}
                </dd>
              </div>
              <div className="min-w-0 col-span-1 md:col-span-3">
                <dt className="text-[13px] font-medium leading-snug text-muted">
                  Dates
                </dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-ink/85">
                  {study.dates}
                </dd>
              </div>
              {study.location && (
                <div className="min-w-0 col-span-1 md:col-span-2">
                  <dt className="text-[13px] font-medium leading-snug text-muted">
                    Location
                  </dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-ink/85">
                    {study.location}
                  </dd>
                </div>
              )}
              <div
                className={cn(
                  "min-w-0",
                  hasLocation
                    ? "col-span-2 md:col-span-3"
                    : "col-span-1 md:col-span-4",
                )}
              >
                <dt className="text-[13px] font-medium leading-snug text-muted">
                  Source
                </dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-ink/85">
                  {study.sourceLabel}
                </dd>
              </div>
            </dl>
          </div>

          <CaseStudyMobileContents items={tocItems} studyName={study.name} />

          <div className="site-container mt-10 sm:mt-12 lg:mt-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
              <aside className="hidden lg:col-span-3 lg:block">
                <div className="sticky top-24">
                  <CaseStudyToc items={tocItems} />
                </div>
              </aside>

              <div className="min-w-0 lg:col-span-8 lg:col-start-5">
                <div className="max-w-measure space-y-14 sm:space-y-16 lg:space-y-[72px]">
                  <section
                    id={study.overview.id}
                    tabIndex={-1}
                    aria-labelledby={`${study.overview.id}-heading`}
                    className={cn(SECTION_SCROLL_CLASS, SECTION_STACK_CLASS)}
                  >
                    <h2
                      id={`${study.overview.id}-heading`}
                      className={H2_CLASS}
                    >
                      {study.overview.heading}
                    </h2>
                    <SectionBody
                      section={study.overview}
                      studySlug={study.slug}
                      screenshots={screenshots}
                    />
                  </section>

                  {hasGalleryMedia && (
                    <section
                      id="gallery"
                      tabIndex={-1}
                      aria-labelledby="gallery-heading"
                      className={cn(
                        SECTION_SCROLL_CLASS,
                        SECTION_STACK_CLASS,
                      )}
                    >
                      <h2 id="gallery-heading" className={H2_CLASS}>
                        Screenshots and prototype
                      </h2>
                      {gallery.length === 1 ? (
                        <ProjectMedia
                          asset={gallery[0]}
                          aspectRatio="16 / 10"
                          sizes="(min-width: 1320px) 686px, (min-width: 1024px) 598px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
                          previewLabel={getScreenshotPreviewLabelForSrc(
                            screenshots,
                            gallery[0].src,
                          )}
                        />
                      ) : gallery.length > 1 ? (
                        <div
                          className={cn(
                            "grid grid-cols-1 gap-8 sm:gap-6",
                            gallery.length === 3
                              ? "sm:grid-cols-3"
                              : "sm:grid-cols-2",
                          )}
                        >
                          {gallery.map((asset, index) => {
                            const spansTrailingRow =
                              gallery.length >= 5 &&
                              gallery.length % 2 === 1 &&
                              index === gallery.length - 1;
                            const sizes = spansTrailingRow
                              ? "(min-width: 1320px) 686px, (min-width: 1024px) 598px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
                              : gallery.length === 3
                                ? "(min-width: 1320px) 213px, (min-width: 1024px) 185px, (min-width: 640px) calc((100vw - 112px) / 3), calc(100vw - 40px)"
                                : "(min-width: 1320px) 331px, (min-width: 1024px) 287px, (min-width: 640px) calc((100vw - 88px) / 2), calc(100vw - 40px)";
                            return (
                              <ProjectMedia
                                key={asset.src}
                                asset={asset}
                                aspectRatio="16 / 10"
                                sizes={sizes}
                                previewLabel={getScreenshotPreviewLabelForSrc(
                                  screenshots,
                                  asset.src,
                                )}
                                className={cn(
                                  "h-full min-w-0",
                                  spansTrailingRow && "sm:col-span-2",
                                )}
                              />
                            );
                          })}
                        </div>
                      ) : null}
                      {video && (
                        <div
                          className={cn(
                            "grid grid-cols-1 gap-8 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] sm:items-center sm:gap-8 lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)]",
                            gallery.length > 0 &&
                              "border-t border-line pt-8 sm:pt-10",
                          )}
                        >
                          <div className="mx-auto w-full max-w-[260px] sm:mx-0 sm:max-w-none">
                            <ProjectVideo video={video} />
                          </div>
                          <div className="min-w-0 sm:max-w-[46ch]">
                            <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[20px]">
                              Early interface prototype
                            </h3>
                            <div className="mt-3 text-[16px] leading-[1.7] text-ink/80 sm:text-[17px]">
                              <p>
                                A July 2024 prototype of the sidebar: one
                                section opens at a time, and the active header
                                is highlighted in teal.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </section>
                  )}

                  {study.metrics && study.metrics.length > 0 && (
                    <section
                      id="outcomes-snapshot"
                      tabIndex={-1}
                      aria-labelledby="outcomes-snapshot-heading"
                      className={cn(
                        SECTION_SCROLL_CLASS,
                        SECTION_STACK_CLASS,
                      )}
                    >
                      <h2
                        id="outcomes-snapshot-heading"
                        className={H2_CLASS}
                      >
                        Results
                      </h2>
                      <ul
                        className={cn(
                          "grid grid-cols-1 gap-8",
                          metricsGridClass,
                        )}
                      >
                        {study.metrics.map((metric) => (
                          <li
                            key={metric.label}
                            className="min-w-0 border-t border-line pt-5"
                          >
                            <p
                              className={cn(
                                "break-words font-semibold tracking-[-0.035em] text-ink tabular-nums",
                                metric.value.length > 12
                                  ? "text-[44px] lg:text-[40px] min-[1141px]:text-[44px]"
                                  : "text-[clamp(2.75rem,5vw,3.5rem)]",
                                "leading-[1.05]",
                              )}
                            >
                              {formatMetricValue(metric.value)}
                            </p>
                            <p className="mt-3 text-[15px] leading-relaxed text-ink/80 sm:text-[16px]">
                              {metric.label}
                            </p>
                            <p className="mt-2 text-[13px] leading-relaxed text-muted">
                              {metric.attribution}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {study.timeline && (
                    <section
                      id="timeline"
                      tabIndex={-1}
                      aria-labelledby="timeline-heading"
                      className={cn(
                        SECTION_SCROLL_CLASS,
                        SECTION_STACK_CLASS,
                      )}
                    >
                      <h2 id="timeline-heading" className={H2_CLASS}>
                        {study.timeline.heading}
                      </h2>
                      {study.timeline.intro && (
                        <p className={BODY_TEXT_CLASS}>
                          {study.timeline.intro}
                        </p>
                      )}
                      <ol className="border-l border-line">
                        {study.timeline.entries.map((entry) => (
                          <li
                            key={`${entry.role}-${entry.dates}`}
                            className="relative pb-10 pl-6 last:pb-0 sm:pl-8"
                          >
                            <span
                              className="absolute -left-[5px] top-[7px] h-[9px] w-[9px] rounded-full border-2 border-canvas bg-ink"
                              aria-hidden="true"
                            />
                            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                              <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[20px]">
                                {entry.role}
                              </h3>
                              <p className="shrink-0 text-[13px] font-medium tabular-nums text-muted sm:text-right sm:text-[14px]">
                                {entry.dates}
                                {entry.location ? (
                                  <span className="block sm:inline">
                                    {" "}
                                    · {entry.location}
                                  </span>
                                ) : null}
                              </p>
                            </div>
                            <BulletList
                              items={entry.points}
                              className="mt-3.5"
                              textClassName="text-[16px] leading-[1.7] text-ink/80 sm:text-[17px]"
                            />
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}

                  <section
                    id="contributions"
                    tabIndex={-1}
                    aria-labelledby="contributions-heading"
                    className={cn(SECTION_SCROLL_CLASS, SECTION_STACK_CLASS)}
                  >
                    <h2 id="contributions-heading" className={H2_CLASS}>
                      {study.contributions.heading}
                    </h2>
                    {study.contributions.intro && (
                      <p className={BODY_TEXT_CLASS}>
                        {study.contributions.intro}
                      </p>
                    )}
                    {study.contributions.visuals ? (
                      <VisualContributions contributions={study.contributions} />
                    ) : (
                      <div className="border-y border-line">
                        {(study.contributions.groups ?? []).map(
                          (group, index) => (
                            <div
                              key={group.label}
                              className="grid grid-cols-1 gap-4 border-b border-line py-7 last:border-b-0 sm:grid-cols-12 sm:gap-x-6 sm:py-8 lg:gap-x-8"
                            >
                              <div className="min-w-0 sm:col-span-4">
                                <h3 className="flex items-baseline gap-2.5 text-[13px] font-semibold uppercase leading-snug tracking-[0.12em] text-muted sm:text-[14px]">
                                  <span
                                    className="shrink-0 tabular-nums text-accent"
                                    aria-hidden="true"
                                  >
                                    {String(index + 1).padStart(2, "0")}
                                  </span>
                                  <span>{group.label}</span>
                                </h3>
                              </div>
                              <div className="min-w-0 sm:col-span-8">
                                <BulletList
                                  items={group.items}
                                  textClassName="text-[16px] leading-[1.7] text-ink/80 sm:text-[17px]"
                                />
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                    )}
                  </section>

                  <section
                    id="stack"
                    tabIndex={-1}
                    aria-labelledby="stack-heading"
                    className={cn(SECTION_SCROLL_CLASS, SECTION_STACK_CLASS)}
                  >
                    <h2 id="stack-heading" className={H2_CLASS}>
                      Tech stack
                    </h2>
                    <TechStackList technologies={study.technologies} />
                    {study.techNote && (
                      <p className="text-[15px] leading-[1.7] text-muted sm:text-[16px]">
                        {study.techNote}
                      </p>
                    )}
                  </section>

                  {study.sections.map((section) => (
                    <ContentBlock
                      key={section.id}
                      section={section}
                      studyName={study.name}
                      studySlug={study.slug}
                      screenshots={screenshots}
                    />
                  ))}

                  <section
                    id={study.status.id}
                    tabIndex={-1}
                    aria-labelledby={`${study.status.id}-heading`}
                    className={cn(SECTION_SCROLL_CLASS, SECTION_STACK_CLASS)}
                  >
                    <h2
                      id={`${study.status.id}-heading`}
                      className={H2_CLASS}
                    >
                      {study.status.heading}
                    </h2>
                    <div
                      className={cn(
                        "border-l-2 pl-5 sm:pl-6",
                        statusBorderClasses[study.statusTone],
                      )}
                    >
                      <p className="flex items-center gap-2.5 text-[15px] font-semibold leading-snug text-ink">
                        <StatusIcon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            statusIconClasses[study.statusTone],
                          )}
                          aria-hidden="true"
                        />
                        {study.statusLabel}
                      </p>
                      {study.status.paragraphs &&
                        study.status.paragraphs.length > 0 && (
                          <div className="mt-3 space-y-4">
                            {study.status.paragraphs.map((paragraph) => (
                              <p
                                key={paragraph}
                                className="text-[16px] leading-[1.7] text-ink/80 sm:text-[17px]"
                              >
                                <InlineText text={paragraph} />
                              </p>
                            ))}
                          </div>
                        )}
                    </div>
                    <dl className="grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-2 sm:gap-8">
                      <div className="min-w-0">
                        <dt className="text-[13px] font-medium text-muted">
                          Status
                        </dt>
                        <dd className="mt-1.5 text-[16px] leading-[1.7] text-ink/80">
                          <InlineText text={study.statusDetail} />
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="text-[13px] font-medium text-muted">
                          Source access
                        </dt>
                        <dd className="mt-1.5 text-[16px] leading-[1.7] text-ink/80">
                          {study.sourceLabel} ·{" "}
                          <InlineText text={study.sourceDetail} />
                        </dd>
                      </div>
                    </dl>
                  </section>

                  <section
                    id="links"
                    tabIndex={-1}
                    aria-labelledby="links-heading"
                    className={cn(SECTION_SCROLL_CLASS, SECTION_STACK_CLASS)}
                  >
                    <h2 id="links-heading" className={H2_CLASS}>
                      Links and related work
                    </h2>
                    <ul className="divide-y divide-line border-y border-line">
                      {study.links.map((link) => (
                        <li key={link.href} className="py-4">
                          <ResourceAnchor link={link} variant="list" />
                          {link.description && (
                            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                              {link.description}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>

                    {relatedStudies.length > 0 && (
                      <div className="space-y-4 pt-2">
                        <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[20px]">
                          Related case studies
                        </h3>
                        <ul className="divide-y divide-line border-y border-line">
                          {relatedStudies.map((related) => (
                            <li key={related.slug}>
                              <Link
                                href={`/projects/${related.slug}`}
                                className="group flex min-h-11 flex-col gap-1 py-4 transition-colors"
                              >
                                <span className="flex items-start justify-between gap-4">
                                  <span className="text-[17px] font-medium leading-snug text-ink transition-colors group-hover:text-accent">
                                    {related.name}
                                  </span>
                                  <ArrowRight
                                    className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                                    aria-hidden="true"
                                  />
                                </span>
                                <span className="text-[15px] leading-relaxed text-muted">
                                  {related.summary}
                                </span>
                                <span className="text-[13px] text-muted">
                                  {related.category}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </section>

                  <section
                    id="sources"
                    tabIndex={-1}
                    aria-labelledby="sources-heading"
                    className={cn(SECTION_SCROLL_CLASS, SECTION_STACK_CLASS)}
                  >
                    <h2 id="sources-heading" className={H2_CLASS}>
                      Sources and notes
                    </h2>
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-[16px] font-semibold leading-snug text-ink sm:text-[17px]">
                          Sources
                        </h3>
                        <BulletList
                          items={study.sources}
                          className="mt-3"
                          textClassName="text-[15px] leading-[1.7] text-ink/75 sm:text-[16px]"
                        />
                      </div>
                      <div className="border-t border-line pt-6">
                        <h3 className="text-[16px] font-semibold leading-snug text-ink sm:text-[17px]">
                          Notes
                        </h3>
                        <p className="mt-3 text-[15px] leading-[1.7] text-ink/75 sm:text-[16px]">
                          {study.disclosure}
                        </p>
                      </div>
                    </div>
                  </section>

                  <section
                    aria-labelledby="discuss-heading"
                    className="border-t border-line pt-8 sm:pt-10"
                  >
                    <h2
                      id="discuss-heading"
                      className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[30px]"
                    >
                      Questions about this project?
                    </h2>
                    <p className="mt-3 max-w-measure text-[17px] leading-[1.7] text-muted sm:text-[18px]">
                      Email me or use the contact form.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-[15px] font-medium text-surface transition-colors hover:bg-accent"
                      >
                        <Mail
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        Email me about this work
                      </a>
                      <Link
                        href="/#contact"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:border-ink/25 hover:bg-line/30"
                      >
                        Use the contact form
                      </Link>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </article>

        <nav
          aria-label="More case studies"
          className="site-container mt-16 border-t border-line pt-10 sm:mt-20 sm:pt-12"
        >
          <div
            className={cn(
              "grid grid-cols-1 gap-4",
              previousStudy && nextStudy && "md:grid-cols-2 md:gap-6 lg:gap-8",
            )}
          >
            {previousStudy && (
              <Link
                href={`/projects/${previousStudy.slug}`}
                className="group flex min-w-0 flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ink/25 sm:p-6"
              >
                <span className="flex items-center gap-2 text-[13px] font-medium text-muted">
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Previous case study
                </span>
                <span className="mt-2.5 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-accent sm:text-[24px]">
                  {previousStudy.name}
                </span>
                <span className="mt-2 text-[15px] leading-relaxed text-muted">
                  {previousStudy.summary}
                </span>
              </Link>
            )}

            {nextStudy && (
              <Link
                href={`/projects/${nextStudy.slug}`}
                className="group flex min-w-0 flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ink/25 sm:p-6"
              >
                <span className="flex items-center justify-between gap-2 text-[13px] font-medium text-muted">
                  <span>Next case study</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2.5 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-accent sm:text-[24px]">
                  {nextStudy.name}
                </span>
                <span className="mt-2 text-[15px] leading-relaxed text-muted">
                  {nextStudy.summary}
                </span>
              </Link>
            )}
          </div>

          <div className="mt-10 border-t border-line pt-6 sm:mt-12">
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg text-[15px] font-medium text-ink underline decoration-ink/50 decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All projects
            </Link>
          </div>
        </nav>
      </main>

      <CaseStudyBackToTop />
      <SiteFooter />
    </CaseStudyLightbox>
  );
}
