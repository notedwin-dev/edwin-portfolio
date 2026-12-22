import type { MetadataRoute } from "next"
import { caseStudies } from "@/lib/case-studies"
import { SITE_URL } from "@/lib/site"

// Stable content dates (YYYY-MM-DD). Update these when the corresponding
// page content changes instead of emitting the request/build time.
const SITE_UPDATED = "2026-12-22"
const PROJECTS_UPDATED = "2026-12-22"
const CASE_STUDY_UPDATED: Record<string, string> = {
  zenfinance: "2026-12-22",
  aimis: "2026-12-22",
  "sudu-ai": "2026-12-22",
  "miss-valentina": "2026-12-22",
  apspace: "2026-12-22",
}
const DEFAULT_CASE_STUDY_UPDATED = "2026-12-22"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: PROJECTS_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...caseStudies.map((study) => ({
      url: `${SITE_URL}/projects/${study.slug}`,
      lastModified:
        CASE_STUDY_UPDATED[study.slug] ?? DEFAULT_CASE_STUDY_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
