import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/case-study-page";
import {
  caseStudies,
  getCaseStudy,
  getCaseStudyUrl,
} from "@/lib/case-studies";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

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
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary",
      title: study.metaTitle,
      description: study.metaDescription,
      images: [DEFAULT_OG_IMAGE],
    },
  };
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

  return <CaseStudyPage study={study} />;
}
