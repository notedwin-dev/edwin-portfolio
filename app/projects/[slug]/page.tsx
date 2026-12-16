import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/case-study-page";
import {
  caseStudies,
  getCaseStudy,
  getCaseStudyUrl,
} from "@/lib/case-studies";
import { PERSON_ID, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return {};
  }

  const url = getCaseStudyUrl(study.slug);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      absolute: study.metaTitle,
    },
    description: study.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      title: study.metaTitle,
      description: study.metaDescription,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      authors: [`${SITE_URL}/`],
    },
    twitter: {
      card: "summary_large_image",
      title: study.metaTitle,
      description: study.metaDescription,
    },
  };
}

function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function buildCaseStudyJsonLd(study: NonNullable<ReturnType<typeof getCaseStudy>>) {
  const url = getCaseStudyUrl(study.slug);
  const websiteId = `${SITE_URL}/#website`;
  const imageUrl = `${url}/opengraph-image`;

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: study.title,
    name: study.title,
    description: study.metaDescription,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    image: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
      caption: `${study.name} case study by Edwin Ng`,
    },
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
    isPartOf: { "@id": websiteId },
    articleSection: "Case Studies",
    keywords: study.technologies.join(", "),
    inLanguage: "en",
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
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
        item: `${SITE_URL}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: study.name,
        item: url,
      },
    ],
  };

  return { article, breadcrumbs };
}

export default async function CaseStudyRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const { article, breadcrumbs } = buildCaseStudyJsonLd(study);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(article) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }}
      />
      <CaseStudyPage study={study} />
    </>
  );
}
