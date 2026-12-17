import type { Metadata } from "next";
import Link from "next/link";
import {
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
import { InnerSiteHeader } from "@/components/inner-site-header";
import { SiteFooter } from "@/components/site-footer";
import { cn } from "@/lib/utils";
import {
  caseStudies,
  getCaseStudyUrl,
  GITHUB_PROFILE_URL,
  type CaseStudy,
} from "@/lib/case-studies";
import { PERSON_ID, SITE_NAME, SITE_URL } from "@/lib/site";

const CONTACT_EMAIL = "hi@notedwin.dev";
const APSPACE_REPO_URL =
  "https://github.com/notedwin-dev/ApSpace-Discord-Bot";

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

const statusToneClasses: Record<CaseStudy["statusTone"], string> = {
  private: "border-sky-500/40 bg-sky-500/10 text-sky-200",
  archived: "border-amber-500/40 bg-amber-500/10 text-amber-200",
  public: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
};

const statusSummary = (
  [
    { tone: "public", label: "Live / public source" },
    { tone: "private", label: "Private source" },
    { tone: "archived", label: "Archived" },
  ] as const
).map((item) => ({
  ...item,
  count: caseStudies.filter((study) => study.statusTone === item.tone).length,
}));

const activeStatusSummary = statusSummary.filter((item) => item.count > 0);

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

function StudyBadges({ study }: { study: CaseStudy }) {
  const StatusIcon =
    study.statusTone === "archived"
      ? Archive
      : study.statusTone === "public"
        ? Globe
        : Lock;
  const statusMentionsSource = study.statusLabel
    .toLowerCase()
    .includes(study.sourceLabel.toLowerCase());

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge
        variant="outline"
        className={cn(
          "max-w-full whitespace-normal text-left font-semibold leading-snug",
          statusToneClasses[study.statusTone]
        )}
      >
        <StatusIcon
          className="mr-1.5 h-3.5 w-3.5 shrink-0"
          aria-hidden="true"
        />
        <span>{study.statusLabel}</span>
      </Badge>
      {!statusMentionsSource && (
        <Badge
          variant="outline"
          className="border-gray-700 bg-gray-950/60 text-gray-300"
        >
          Source: {study.sourceLabel}
        </Badge>
      )}
    </div>
  );
}

function StudyTechList({ study }: { study: CaseStudy }) {
  return (
    <ul
      className="flex flex-wrap gap-2"
      aria-label={`Technologies used in ${study.name}`}
    >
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
  );
}

function StudyActions({ study }: { study: CaseStudy }) {
  const externalLinks = study.links.filter((link) => link.kind === "external");

  return (
    <div className="flex flex-col gap-3">
      <Link
        href={`/projects/${study.slug}`}
        className={cn(
          buttonVariants({ size: "sm" }),
          "h-auto min-h-11 w-full justify-center whitespace-normal bg-white px-4 py-2.5 text-center leading-snug text-black hover:bg-gray-200 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:justify-start sm:text-left"
        )}
      >
        <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
        Read the {study.name} case study
      </Link>
      {externalLinks.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "h-auto min-h-11 max-w-full whitespace-normal border-gray-600 bg-transparent px-3 py-2 text-left leading-snug text-white hover:bg-white hover:text-black focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              )}
            >
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              {link.label}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function FeaturedCaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="mb-6 overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-900/70 via-gray-900/50 to-gray-950/60 transition-colors hover:border-gray-700 sm:mb-8">
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-10">
        <div className="min-w-0">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
            Featured case study
          </p>
          <div className="mb-4">
            <StudyBadges study={study} />
          </div>
          <h3 className="mb-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            <Link
              href={`/projects/${study.slug}`}
              className="inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
            >
              {study.name}
            </Link>
          </h3>
          <p className="mb-5 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            {study.summary}
          </p>
          <StudyTechList study={study} />
        </div>

        <div className="flex min-w-0 flex-col gap-5 lg:border-l lg:border-gray-800 lg:pl-10">
          <dl className="grid grid-cols-1 gap-3 text-sm xs:grid-cols-2">
            <div>
              <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                Role
              </dt>
              <dd className="mt-1 leading-relaxed text-gray-300">
                {study.role}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Dates
              </dt>
              <dd className="mt-1 leading-relaxed text-gray-300">
                {study.dates}
              </dd>
            </div>
          </dl>

          <p className="text-sm leading-relaxed text-gray-400">
            {study.statusDetail}
          </p>

          <div className="mt-auto border-t border-gray-800 pt-5">
            <StudyActions study={study} />
          </div>
        </div>
      </div>
    </article>
  );
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-gray-800 bg-gray-900/50 p-6 transition-colors hover:border-gray-700 hover:bg-gray-900/70 sm:p-7">
      <div className="mb-4">
        <StudyBadges study={study} />
      </div>

      <h3 className="mb-2 text-2xl font-bold tracking-tight text-white">
        <Link
          href={`/projects/${study.slug}`}
          className="inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
        >
          {study.name}
        </Link>
      </h3>

      <p className="mb-5 text-base leading-relaxed text-gray-300">
        {study.summary}
      </p>

      <dl className="mb-5 grid grid-cols-1 gap-3 text-sm xs:grid-cols-2">
        <div>
          <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            Role
          </dt>
          <dd className="mt-1 leading-relaxed text-gray-300">{study.role}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Dates
          </dt>
          <dd className="mt-1 leading-relaxed text-gray-300">
            {study.dates}
          </dd>
        </div>
      </dl>

      <div className="mb-5">
        <StudyTechList study={study} />
      </div>

      <p className="mb-6 text-sm leading-relaxed text-gray-400">
        {study.statusDetail}
      </p>

      <div className="mt-auto border-t border-gray-800 pt-5">
        <StudyActions study={study} />
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const [featuredStudy, ...otherStudies] = caseStudies;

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
      <div className="min-h-screen bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to content
      </a>

      <InnerSiteHeader active="projects" />

      <main
        id="main-content"
        className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-8 lg:px-8"
      >
        <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-400">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li
              aria-current="page"
              className="inline-flex min-h-11 items-center text-gray-200"
            >
              Projects &amp; Case Studies
            </li>
          </ol>
        </nav>

        <header className="mb-10 max-w-3xl sm:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
            Edwin Ng — selected work
          </p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Projects &amp; Case Studies
          </h1>
          <p className="text-base leading-relaxed text-gray-300 sm:text-lg">
            A closer look at the {caseStudies.length} projects I&apos;ve
            designed, built, and maintained: {STUDY_NAME_LIST}. Each write-up
            covers the problem, what I built, the architecture, and where the
            source code stands today.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-gray-300">
            <span className="rounded-full border border-gray-800 bg-gray-900/60 px-3 py-1">
              Case studies: {caseStudies.length}
            </span>
            {activeStatusSummary.map((item) => (
              <span
                key={item.tone}
                className={cn(
                  "rounded-full border px-3 py-1 font-medium",
                  statusToneClasses[item.tone]
                )}
              >
                {item.label}: {item.count}
              </span>
            ))}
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
            <p className="max-w-3xl text-base leading-relaxed text-gray-300">
              Each case study walks through the product context, what I worked
              on, the architecture, and the outcome — clearly marking where the
              source code is public, private, or archived.
            </p>
          </div>

          {featuredStudy ? (
            <>
              <FeaturedCaseStudyCard study={featuredStudy} />
              {otherStudies.length > 0 && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {otherStudies.map((study) => (
                    <CaseStudyCard key={study.slug} study={study} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="text-base text-gray-400">
              Case studies are on the way.
            </p>
          )}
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
              Community &amp; Open Source
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-gray-300">
              A side project shared openly with the community, separate from
              the case studies above.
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
              A Discord bot that brings APU students&apos; auto-scheduled
              timetables into their Discord servers. The source code is public
              and free to explore on GitHub.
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
                "h-auto min-h-11 w-full max-w-full justify-start whitespace-normal border-gray-600 bg-transparent px-3 py-2 text-left leading-snug text-white hover:bg-white hover:text-black focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
              )}
            >
              <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                View ApSpace Discord Bot on GitHub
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
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <h2
                id="github-repositories-heading"
                className="text-2xl font-bold text-white sm:text-3xl"
              >
                Public Repositories on GitHub
              </h2>
              <p className="max-w-3xl text-base leading-relaxed text-gray-300">
                A live snapshot of my public repositories on GitHub — open any
                project to explore the code, or visit my profile for the full
                list.
              </p>
            </div>
            <a
              href={`${GITHUB_PROFILE_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "h-auto min-h-11 w-full shrink-0 justify-center whitespace-normal border-gray-600 bg-transparent px-3 py-2 text-white hover:bg-white hover:text-black focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
              )}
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
                "h-auto min-h-11 w-full justify-center whitespace-normal bg-white px-4 py-2.5 text-black hover:bg-gray-200 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
              )}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact form
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "h-auto min-h-11 w-full justify-center whitespace-normal border-gray-600 bg-transparent px-4 py-2.5 text-white hover:bg-white hover:text-black focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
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
                "h-auto min-h-11 w-full justify-center whitespace-normal border-gray-600 bg-transparent px-4 py-2.5 text-white hover:bg-white hover:text-black focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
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
    </>
  );
}
