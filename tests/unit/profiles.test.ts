import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { OfficialProfiles } from "@/components/official-profiles"
import { SiteFooter } from "@/components/site-footer"
import {
  PROFILE_GROUPS,
  PROFILES,
  getProfile,
  getVisibleProfiles,
  type ProfileGroupId,
  type ProfileId,
} from "@/lib/site"

const EXPECTED_VISIBLE: Record<ProfileGroupId, ProfileId[]> = {
  professional: ["github", "linkedin", "fiverr"],
  youtube: ["youtube-official", "youtube-dev", "youtube-creatives"],
  social: ["instagram"],
}

const YOUTUBE_DESCRIPTIONS: Partial<Record<ProfileId, string>> = {
  "youtube-official":
    "Music releases, artist updates, and official NotEdwin music videos.",
  "youtube-dev": "Coding tutorials, tech videos and side-project breakdowns.",
  "youtube-creatives":
    "Smartphone photography tutorials, video-editing behind the scenes, and occasional vlogs.",
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#x27;")
}

function getAnchors(html: string) {
  return [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map((match) => ({
    attributes: match[1],
    content: match[2],
  }))
}

function findAnchor(html: string, href: string) {
  const matches = getAnchors(html).filter((anchor) =>
    anchor.attributes.includes(`href="${href}"`),
  )
  expect(matches).toHaveLength(1)
  return matches[0]
}

describe("official profiles registry contract", () => {
  it("keeps the confirmed visible profiles grouped in order", () => {
    expect(PROFILE_GROUPS.map((group) => group.id)).toEqual([
      "professional",
      "youtube",
      "social",
    ])
    for (const group of PROFILE_GROUPS) {
      expect(getVisibleProfiles(group.id).map((profile) => profile.id)).toEqual(
        EXPECTED_VISIBLE[group.id],
      )
    }
    expect(
      PROFILES.filter((profile) => profile.visible).map((profile) => profile.id),
    ).toEqual(Object.values(EXPECTED_VISIBLE).flat())
  })

  it("keeps the owner-confirmed YouTube descriptions in the registry", () => {
    for (const [id, description] of Object.entries(YOUTUBE_DESCRIPTIONS)) {
      const profile = getProfile(id as ProfileId)
      expect(profile.group).toBe("youtube")
      expect(profile.visible).toBe(true)
      expect(profile.description).toBe(description)
    }
  })
})

describe("OfficialProfiles section", () => {
  const html = renderToStaticMarkup(createElement(OfficialProfiles))

  it("renders an anchored section with a clean heading hierarchy", () => {
    expect(html).toContain('<section id="profiles"')
    expect(html).toContain('aria-labelledby="profiles-heading"')
    expect(html).toContain('<h2 id="profiles-heading"')
    expect(html).toContain("Official profiles")
    for (const group of PROFILE_GROUPS) {
      expect(html).toContain(escapeHtml(group.title))
      expect(html).toContain(escapeHtml(group.description))
    }
    expect(html.match(/<h3\b/g)).toHaveLength(PROFILE_GROUPS.length)
  })

  it("renders every visible profile from lib/site.ts as a safe external link", () => {
    for (const profile of PROFILES.filter((entry) => entry.visible)) {
      const anchor = findAnchor(html, profile.url)
      expect(anchor.attributes).toContain('target="_blank"')
      expect(anchor.attributes).toContain('rel="noopener noreferrer"')
      expect(anchor.attributes).toContain('class="group flex min-h-11')
      expect(anchor.content).toContain(escapeHtml(profile.label))
      expect(anchor.content).toContain(escapeHtml(profile.handle))
      expect(anchor.content).toContain(escapeHtml(profile.description))
      expect(anchor.content).toContain("(opens in new tab)")
      expect(anchor.content).toContain('aria-hidden="true"')
    }
    for (const description of Object.values(YOUTUBE_DESCRIPTIONS)) {
      expect(html).toContain(escapeHtml(description))
    }
  })

  it("never renders the hidden Reddit or inactive X profiles", () => {
    const hidden = PROFILES.filter((profile) => !profile.visible)
    expect(hidden.map((profile) => profile.id)).toEqual(["x", "reddit"])
    for (const profile of hidden) {
      expect(html).not.toContain(profile.url)
      expect(html).not.toContain(escapeHtml(profile.label))
      expect(html).not.toContain(escapeHtml(profile.handle))
      expect(html).not.toContain(escapeHtml(profile.description))
    }
    expect(html).not.toContain("twitter.com")
    expect(html).not.toContain("reddit.com")
  })
})

describe("SiteFooter profile links", () => {
  const html = renderToStaticMarkup(createElement(SiteFooter))

  it("renders all visible profiles from the centralized registry", () => {
    for (const profile of PROFILES.filter((entry) => entry.visible)) {
      const anchor = findAnchor(html, profile.url)
      expect(anchor.attributes).toContain('target="_blank"')
      expect(anchor.attributes).toContain('rel="noopener noreferrer"')
      expect(anchor.attributes).toContain("min-h-11")
      expect(anchor.content).toContain(escapeHtml(profile.label))
      expect(anchor.content).toContain("(opens in new tab)")
    }
    for (const profile of PROFILES.filter((entry) => !entry.visible)) {
      expect(html).not.toContain(profile.url)
      expect(html).not.toContain(escapeHtml(profile.label))
    }
  })

  it("links to the homepage profiles anchor without duplicating its id", () => {
    expect(html).toContain('href="/#profiles"')
    expect(html).toContain(">Profiles</a>")
    expect(html).toContain('id="footer-profiles"')
    expect(html).not.toContain('id="profiles"')
  })
})
