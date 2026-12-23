import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Mail,
} from "lucide-react"
import { GitHubRepoBrowser } from "@/components/github-repo-browser"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { WorkGallery } from "@/components/work-gallery"
import {
  caseStudies,
  getCaseStudyUrl,
  GITHUB_PROFILE_URL,
} from "@/lib/case-studies"
import { PERSON_ID, SITE_NAME, SITE_URL } from "@/lib/site"
import { workCards } from "@/lib/work-cards"

const CONTACT_EMAIL = "hi@notedwin.dev"

const PROJECTS_URL = `${SITE_URL}/projects`
const PROJECTS_TITLE = "Projects & Case Studies | Edwin Ng (NotEdwin)"
const STUDY_NAME_LIST = new Intl.ListFormat("en", {
  style: "long",
  type: "conjunction",
}).format(caseStudies.map((study) => study.name))
const PROJECTS_DESCRIPTION = `Projects and case studies by Edwin Ng (NotEdwin): ${STUDY_NAME_LIST}. Each one covers the problem, what I built and where to find the code.`

const CASE_STUDY_CARD_COUNT = workCards.filter(
  (card) => card.group === "case-study",
).length
const OPEN_SOURCE_CARD_COUNT = workCards.filter(
  (card) => card.group === "open-source",
).length
const CASE_STUDY_COUNT_LABEL = `${CASE_STUDY_CARD_COUNT} case ${CASE_STUDY_CARD_COUNT === 1 ? "study" : "studies"}`
const OPEN_SOURCE_COUNT_LABEL = `${OPEN_SOURCE_CARD_COUNT} open-source ${OPEN_SOURCE_CARD_COUNT === 1 ? "project" : "projects"}`
const PROJECTS_INTRO = `${CASE_STUDY_COUNT_LABEL} and ${OPEN_SOURCE_COUNT_LABEL}. Each story covers the problem, what I built and where to find the code.`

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
}

const statusSummary = (
  [
    { tone: "public", label: "Live or public code" },
    { tone: "private", label: "Private code" },
    { tone: "archived", label: "Archived" },
  ] as const
)
  .map((item) => ({
    ...item,
    count: caseStudies.filter((study) => study.statusTone === item.tone).length,
  }))
  .filter((item) => item.count > 0)

function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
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
      const studyUrl = getCaseStudyUrl(study.slug)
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
      }
    }),
  },
}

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
}

export default function ProjectsPage() {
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-control focus:border focus:border-line focus:bg-surface focus:px-4 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none"
      >
        <div className="site-container pb-20 pt-8 sm:pb-24 sm:pt-10">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-x-1.5 text-[13px] text-muted">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center rounded-control px-1 transition-colors hover:text-ink"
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

          <header className="pb-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Selected work by Edwin Ng
            </p>
            <h1 className="mt-3 max-w-[14ch] font-display text-[clamp(3rem,5.2vw,4rem)] font-normal leading-[1.0] tracking-[-0.035em] text-ink">
              Projects &amp; case studies
            </h1>
            <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-muted">
              {PROJECTS_INTRO}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-muted">
              {CASE_STUDY_COUNT_LABEL}
              {statusSummary
                .map((item) => ` · ${item.label}: ${item.count}`)
                .join("")}
            </p>
          </header>

          <div className="mt-12 lg:mt-16">
            <WorkGallery tone="paper" priorityLead />
          </div>

          <section
            id="github-repositories"
            aria-labelledby="github-repositories-heading"
            className="mt-16 scroll-mt-24 border-t border-line pt-12 sm:mt-20 sm:pt-14"
          >
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <div className="min-w-0">
                <h2
                  id="github-repositories-heading"
                  className="text-[clamp(2.5rem,3.6vw,3rem)] font-semibold leading-[1.0] tracking-[-0.03em] text-ink"
                >
                  More from GitHub
                </h2>
                <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted">
                  A live list of my public GitHub repositories. Open a project
                  to read the code, or visit my profile to see all of them.
                </p>
              </div>
              <a
                href={`${GITHUB_PROFILE_URL}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-control text-[14px] font-medium text-ink transition-colors hover:text-accent sm:self-auto"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                Full GitHub profile
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>

            <GitHubRepoBrowser />
          </section>

          <section
            aria-labelledby="contact-cta-heading"
            data-ink-section
            className="mt-16 rounded-plate bg-ink p-6 text-white sm:mt-20 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="min-w-0 lg:col-span-7">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
                  Contact
                </p>
                <h2
                  id="contact-cta-heading"
                  className="mt-3 max-w-[18ch] text-[clamp(2.5rem,3.6vw,3rem)] font-semibold leading-[1.0] tracking-[-0.03em] text-white"
                >
                  Have a project or role in mind?
                </h2>
                <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-white/65">
                  I&apos;m open to full-time roles and freelance work. Send me
                  a message and I&apos;ll get back to you.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 lg:col-span-5 lg:justify-end">
                <Link
                  href="/#contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-control bg-surface px-5 text-[14px] font-medium text-ink transition-colors hover:bg-stone"
                >
                  Contact form
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-control text-[14px] font-medium text-white/75 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {CONTACT_EMAIL}
                </a>
                <a
                  href="/Edwin-Ng-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-1.5 rounded-control text-[14px] font-medium text-white/75 transition-colors hover:text-white"
                >
                  View résumé (PDF)
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
