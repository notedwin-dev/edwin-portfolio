import type { Metadata } from "next";
import Link from "next/link";
import { Github } from "lucide-react";
import { GitHubRepoBrowser } from "@/components/github-repo-browser";
import { ProjectMedia } from "@/components/project-media";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/utils";
import {
  caseStudies,
  getCaseStudyUrl,
  GITHUB_PROFILE_URL,
  type CaseStudy,
} from "@/lib/case-studies";
import { getProjectMedia, type ProjectMediaKey } from "@/lib/project-media";
import {
  communityProjects,
  featuredProjects,
  type PortfolioProject,
} from "@/lib/featured-projects";
import { PERSON_ID, SITE_NAME, SITE_URL } from "@/lib/site";

const CONTACT_EMAIL = "hi@notedwin.dev";

const PROJECTS_URL = `${SITE_URL}/projects`;
const PROJECTS_TITLE = "Projects & Case Studies | Edwin Ng (NotEdwin)";
const STUDY_NAME_LIST = new Intl.ListFormat("en", {
  style: "long",
  type: "conjunction",
}).format(caseStudies.map((study) => study.name));
const PROJECTS_DESCRIPTION = `Projects and case studies by Edwin Ng (NotEdwin): ${STUDY_NAME_LIST} — covering the problem, architecture, and source-code status of each build.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    absolute: PROJECTS_TITLE,
  },
  description: PROJECTS_DESCRIPTION,
  alternates: {
    canonical: PROJECTS_URL,
  },
  openGraph: {
    type: "website",
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    url: PROJECTS_URL,
    siteName: SITE_NAME,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
  },
};

const statusSummary = (
  [
    { tone: "public", label: "Live / public source" },
    { tone: "private", label: "Private source" },
    { tone: "archived", label: "Archived" },
  ] as const
)
  .map((item) => ({
    ...item,
    count: caseStudies.filter((study) => study.statusTone === item.tone).length,
  }))
  .filter((item) => item.count > 0);

const SIZES = {
  six: "(min-width: 1320px) 590px, (min-width: 768px) calc((100vw - 112px) * 0.5), calc(100vw - 40px)",
  seven:
    "(min-width: 1320px) 700px, (min-width: 768px) calc((100vw - 112px) * 0.58), calc(100vw - 40px)",
};

function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const collectionPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${PROJECTS_URL}#webpage`,
  url: PROJECTS_URL,
  name: PROJECTS_TITLE,
  description: PROJECTS_DESCRIPTION,
  inLanguage: "en",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": PERSON_ID },
  author: { "@id": PERSON_ID },
  publisher: { "@id": PERSON_ID },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${PROJECTS_URL}/opengraph-image`,
    width: 1200,
    height: 630,
    caption: "Projects & Case Studies by Edwin Ng (NotEdwin)",
  },
  mainEntity: {
    "@type": "ItemList",
    "@id": `${PROJECTS_URL}#case-studies`,
    name: "Case studies by Edwin Ng",
    numberOfItems: caseStudies.length,
    itemListElement: caseStudies.map((study, index) => {
      const studyUrl = getCaseStudyUrl(study.slug);
      return {
        "@type": "ListItem",
        position: index + 1,
        url: studyUrl,
        name: study.name,
        item: {
          "@type": "Article",
          "@id": `${studyUrl}#article`,
          url: studyUrl,
          headline: study.title,
          name: study.title,
          description: study.metaDescription,
          image: {
            "@type": "ImageObject",
            url: `${studyUrl}/opengraph-image`,
            width: 1200,
            height: 630,
            caption: `${study.name} case study by Edwin Ng`,
          },
          author: { "@id": PERSON_ID },
          isPartOf: { "@id": `${SITE_URL}/#website` },
        },
      };
    }),
  },
};

const projectsBreadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${PROJECTS_URL}#breadcrumb`,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Projects & Case Studies",
      item: PROJECTS_URL,
    },
  ],
};

function StatusLine({
  label,
  live = false,
}: {
  label: string;
  live?: boolean;
}) {
  return (
    <p className="flex items-start gap-2 text-[13px] leading-relaxed text-muted">
      <span
        className={cn(
          "mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full",
          live ? "bg-live" : "bg-muted/50",
        )}
        aria-hidden="true"
      />
      <span>{label}</span>
    </p>
  );
}

function StudyLinks({ study }: { study: CaseStudy }) {
  const externalLinks = study.links.filter((link) => link.kind === "external");

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      <Link
        href={`/projects/${study.slug}`}
        className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-accent underline decoration-accent/35 decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
      >
        Read the {study.name} case study
      </Link>
      {externalLinks.map((link) => (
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
            for {study.name} (opens in new tab)
          </span>
        </a>
      ))}
    </div>
  );
}

function StudyFacts({ study }: { study: CaseStudy }) {
  return (
    <dl className="mt-4 space-y-1.5 text-[13px] leading-relaxed text-muted">
      <div className="flex gap-2">
        <dt className="w-12 shrink-0 font-medium text-ink">Role</dt>
        <dd>{study.role}</dd>
      </div>
      <div className="flex gap-2">
        <dt className="w-12 shrink-0 font-medium text-ink">Dates</dt>
        <dd>
          {study.dates}
          {study.location ? ` · ${study.location}` : ""}
        </dd>
      </div>
      <div className="flex gap-2">
        <dt className="w-12 shrink-0 font-medium text-ink">Stack</dt>
        <dd>{study.technologies.slice(0, 6).join(" · ")}</dd>
      </div>
    </dl>
  );
}

function StudyBody({ study }: { study: CaseStudy }) {
  return (
    <div className="min-w-0">
      <StatusLine
        live={study.statusTone === "public"}
        label={study.statusLabel}
      />
      <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-ink">
        {study.name}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        {study.summary}
      </p>
      <StudyFacts study={study} />
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {study.statusDetail}
      </p>
      <div className="mt-2">
        <StudyLinks study={study} />
      </div>
    </div>
  );
}

function OpenSourceBody({ project }: { project: PortfolioProject }) {
  return (
    <div className="min-w-0">
      <StatusLine label={project.status.label} />
      <h3 className="mt-2 text-xl font-semibold leading-tight tracking-tight text-ink">
        {project.title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        {project.purpose}
      </p>
      <dl className="mt-3 space-y-1 text-[13px] leading-relaxed text-muted">
        <div className="flex gap-2">
          <dt className="w-12 shrink-0 font-medium text-ink">Role</dt>
          <dd>{project.role}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-12 shrink-0 font-medium text-ink">Stack</dt>
          <dd>{project.stack.join(" · ")}</dd>
        </div>
      </dl>
      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
        {project.links
          .filter((link) => link.kind === "repo")
          .map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg text-[15px] font-medium text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
            >
              <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
              {link.label}
              <span className="sr-only">
                {" "}
                for {project.title} on GitHub (opens in new tab)
              </span>
            </a>
          ))}
      </div>
    </div>
  );
}

function getMediaKey(slug: string): ProjectMediaKey {
  return slug as ProjectMediaKey;
}

export default function ProjectsPage() {
  const [featuredStudy, ...otherStudies] = caseStudies;
  const openSourceProjects = [
    {
      project: featuredProjects.find((project) => project.id === "devoverflow"),
      mediaKey: "devoverflow" as ProjectMediaKey,
    },
    {
      project: communityProjects.find((project) => project.id === "apspace"),
      mediaKey: "apspace" as ProjectMediaKey,
    },
  ].filter(
    (entry): entry is { project: PortfolioProject; mediaKey: ProjectMediaKey } =>
      Boolean(entry.project),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(collectionPageJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(projectsBreadcrumbJsonLd),
        }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:border focus:border-line focus:bg-surface focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none"
      >
        <div className="site-container py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-muted">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center rounded-lg px-1 transition-colors hover:text-ink"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li
                aria-current="page"
                className="inline-flex min-h-11 items-center px-1 text-ink"
              >
                Projects &amp; case studies
              </li>
            </ol>
          </nav>

          <header className="border-b border-line pb-8 sm:pb-10">
            <p className="text-sm font-medium text-muted">
              Edwin Ng — selected work
            </p>
            <h1 className="mt-3 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Projects &amp; case studies
            </h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
              A closer look at the {caseStudies.length} projects in my selected
              work: {STUDY_NAME_LIST}. Each write-up covers the problem, what I
              built, the architecture, and where the source code stands today.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {caseStudies.length} case studies
              {statusSummary
                .map((item) => ` · ${item.label}: ${item.count}`)
                .join("")}
            </p>
          </header>

          <section
            id="case-studies"
            aria-labelledby="case-studies-heading"
            className="mt-10 scroll-mt-24 sm:mt-14"
          >
            <div className="mb-8 flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <h2
                id="case-studies-heading"
                className="shrink-0 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                Case studies
              </h2>
              <p className="max-w-xl text-[15px] leading-relaxed text-muted">
                Each case study walks through the product context, what I
                worked on, the architecture, and the outcome — clearly marking
                where the source code is public, private, or archived.
              </p>
            </div>

            {featuredStudy ? (
              <>
                <article className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start lg:gap-8">
                  <div className="min-w-0 md:col-span-7">
                    <ProjectMedia
                      asset={getProjectMedia(getMediaKey(featuredStudy.slug)).cover}
                      sizes={SIZES.seven}
                      priority
                    />
                  </div>
                  <div className="min-w-0 md:col-span-5">
                    <StudyBody study={featuredStudy} />
                  </div>
                </article>

                {otherStudies.length > 0 && (
                  <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12 lg:mt-16 lg:gap-x-8">
                    {otherStudies.slice(0, 2).map((study) => (
                      <article
                        key={study.slug}
                        className="min-w-0 md:col-span-6"
                      >
                        <ProjectMedia
                          asset={getProjectMedia(getMediaKey(study.slug)).cover}
                          sizes={SIZES.six}
                        />
                        <div className="mt-5">
                          <StudyBody study={study} />
                        </div>
                      </article>
                    ))}

                    {otherStudies.slice(2).map((study) => (
                      <article
                        key={study.slug}
                        className="min-w-0 md:col-span-12"
                      >
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center lg:gap-8">
                          <div className="min-w-0 md:col-span-5">
                            <StudyBody study={study} />
                          </div>
                          <div className="min-w-0 md:col-span-7">
                            <ProjectMedia
                              asset={getProjectMedia(getMediaKey(study.slug)).cover}
                              sizes={SIZES.seven}
                            />
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p className="text-base text-muted">
                Case studies are on the way.
              </p>
            )}
          </section>

          <section
            id="open-source"
            aria-labelledby="open-source-heading"
            className="mt-16 scroll-mt-24 border-t border-line pt-12 sm:mt-20 sm:pt-14"
          >
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <h2
                id="open-source-heading"
                className="shrink-0 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                Open source &amp; experiments
              </h2>
              <p className="max-w-xl text-[15px] leading-relaxed text-muted">
                Smaller public builds and experiments, separate from the case
                studies above. Source is public where linked; hosted demos are
                only listed when they are live.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12 lg:gap-x-8">
              {openSourceProjects.map(({ project, mediaKey }) => (
                <article key={project.id} className="min-w-0 md:col-span-6">
                  <ProjectMedia
                    asset={getProjectMedia(mediaKey).cover}
                    sizes={SIZES.six}
                  />
                  <div className="mt-5">
                    <OpenSourceBody project={project} />
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="github-repositories"
            aria-labelledby="github-repositories-heading"
            className="mt-16 scroll-mt-24 border-t border-line pt-12 sm:mt-20 sm:pt-14"
          >
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <div>
                <h2
                  id="github-repositories-heading"
                  className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  More from GitHub
                </h2>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
                  A live snapshot of my public repositories — open any project
                  to read the code, or visit my profile for the full list.
                </p>
              </div>
              <a
                href={`${GITHUB_PROFILE_URL}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-lg text-[15px] font-medium text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent sm:self-auto"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                Full GitHub profile
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>

            <GitHubRepoBrowser />
          </section>

          <section
            aria-labelledby="contact-cta-heading"
            className="mt-16 rounded-xl border border-line bg-surface p-6 sm:mt-20 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
              <div className="lg:col-span-7">
                <h2
                  id="contact-cta-heading"
                  className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  Have a role or project in mind?
                </h2>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
                  I&apos;m happy to talk about full-stack development work, the
                  case studies here, or anything in between.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:col-span-5 lg:justify-end">
                <Link
                  href="/#contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-ink px-5 text-[15px] font-medium text-white transition-colors hover:bg-accent"
                >
                  Contact form
                </Link>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  Email {CONTACT_EMAIL}
                </a>
                <a
                  href="/Edwin-Ng-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-lg text-[15px] font-medium text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  View résumé (PDF)
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
