import { describe, expect, it } from "vitest"
import { caseStudies } from "@/lib/case-studies"
import {
  DEFAULT_OG_IMAGE,
  PERSON_ID,
  PERSON_JSON_LD,
  PROFILES,
  SAME_AS_URLS,
  SITE_URL,
  getProfile,
  getVisibleProfiles,
  type ProfileGroupId,
} from "@/lib/site"
import robots from "@/app/robots"
import sitemap from "@/app/sitemap"

const CASE_STUDY_SLUGS = [
  "zenfinance",
  "aimis",
  "sudu-ai",
  "miss-valentina",
  "apspace",
]
const ALL_GROUPS: ProfileGroupId[] = ["professional", "youtube", "social"]

describe("site identity", () => {
  it("uses a canonical HTTPS origin without a trailing slash", () => {
    expect(SITE_URL).toBe("https://notedwin.dev")
    expect(SITE_URL.endsWith("/")).toBe(false)
  })

  it("builds Person JSON-LD with the canonical @id and name", () => {
    expect(PERSON_ID).toBe(`${SITE_URL}/#person`)
    expect(PERSON_JSON_LD["@context"]).toBe("https://schema.org")
    expect(PERSON_JSON_LD["@type"]).toBe("Person")
    expect(PERSON_JSON_LD["@id"]).toBe(PERSON_ID)
    expect(PERSON_JSON_LD.name).toBe("Edwin Ng")
    expect(PERSON_JSON_LD.url).toBe(`${SITE_URL}/`)
    expect(PERSON_JSON_LD.image).toBe(DEFAULT_OG_IMAGE.url)
    expect(PERSON_JSON_LD.sameAs).toEqual(SAME_AS_URLS)
  })

  it("has unique, HTTPS sameAs URLs derived from the profile registry", () => {
    expect(new Set(SAME_AS_URLS).size).toBe(SAME_AS_URLS.length)
    expect(SAME_AS_URLS).toEqual(
      PROFILES.filter((profile) => profile.sameAs).map((profile) => profile.url)
    )
    for (const url of SAME_AS_URLS) {
      expect(url.startsWith("https://")).toBe(true)
    }
    expect(new Set(PROFILES.map((profile) => profile.id)).size).toBe(
      PROFILES.length
    )
  })

  it("hides Reddit from visible profiles while keeping it in sameAs", () => {
    const reddit = getProfile("reddit")
    expect(reddit.visible).toBe(false)
    expect(reddit.sameAs).toBe(true)
    for (const group of ALL_GROUPS) {
      expect(
        getVisibleProfiles(group).some((profile) => profile.id === "reddit")
      ).toBe(false)
    }
    expect(SAME_AS_URLS).toContain(reddit.url)
  })

  it("treats the X profile as inactive and hidden when present", () => {
    const xProfile = PROFILES.find((profile) => profile.id === "x")
    if (xProfile) {
      expect(xProfile.inactive).toBe(true)
      expect(xProfile.visible).toBe(false)
      for (const group of ALL_GROUPS) {
        expect(
          getVisibleProfiles(group).some((profile) => profile.id === "x")
        ).toBe(false)
      }
    }
  })

  it("only marks confirmed active profiles visible and throws on unknown ids", () => {
    for (const profile of PROFILES) {
      if (profile.visible) {
        expect(profile.inactive).not.toBe(true)
        expect(profile.url.startsWith("https://")).toBe(true)
      }
    }
    expect(() => getProfile("unknown" as never)).toThrow(/Unknown profile id/)
  })
})

describe("robots", () => {
  it("allows crawling and declares the canonical sitemap", () => {
    const result = robots()
    expect(result.sitemap).toBe(`${SITE_URL}/sitemap.xml`)
    expect(result.host).toBe(SITE_URL)
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules]
    const rootRule = rules.find(
      (rule) => rule.userAgent === "*" && rule.allow === "/"
    )
    expect(rootRule).toBeDefined()
    const disallow = rootRule?.disallow
    const disallowedPaths = Array.isArray(disallow)
      ? disallow
      : disallow
        ? [disallow]
        : []
    expect(disallowedPaths).toContain("/api/")
    expect(disallowedPaths).not.toContain("/")
  })
})

describe("sitemap", () => {
  it("contains only canonical URLs including home, projects and every case study", () => {
    const entries = sitemap()
    const urls = entries.map((entry) => entry.url)
    expect(new Set(urls).size).toBe(urls.length)
    expect(urls).toEqual([
      `${SITE_URL}/`,
      `${SITE_URL}/projects`,
      ...CASE_STUDY_SLUGS.map((slug) => `${SITE_URL}/projects/${slug}`),
    ])
    for (const url of urls) {
      expect(url.startsWith(`${SITE_URL}/`)).toBe(true)
      expect(url).not.toContain("notedwin.codes")
      expect(url).not.toContain("localhost")
    }
    for (const entry of entries) {
      expect(entry.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(entry.lastModified).toBe("2026-12-22")
    }
  })

  it("keeps the sitemap in sync with the case study list", () => {
    const urls = sitemap().map((entry) => entry.url)
    expect(caseStudies).toHaveLength(CASE_STUDY_SLUGS.length)
    for (const study of caseStudies) {
      expect(urls).toContain(`${SITE_URL}/projects/${study.slug}`)
    }
  })
})

