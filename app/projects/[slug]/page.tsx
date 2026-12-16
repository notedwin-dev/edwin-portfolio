import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/case-study-page";
import {
  caseStudies,
  getCaseStudy,
  getCaseStudyUrl,
  SITE_URL,
} from "@/lib/case-studies";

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
      siteName: "Edwin Ng Portfolio",
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title: study.metaTitle,
      description: study.metaDescription,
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
