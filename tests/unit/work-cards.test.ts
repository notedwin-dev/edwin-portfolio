import { describe, expect, it } from "vitest"
import { getCaseStudy } from "@/lib/case-studies"
import { communityProjects, featuredProjects } from "@/lib/featured-projects"
import { getProjectMedia, isProjectMediaKey } from "@/lib/project-media"
import {
  getWorkCard,
  workCards,
  type WorkCard as WorkCardData,
} from "@/lib/work-cards"

const EXPECTED_ORDER = [
  "zenfinance",
  "aimis",
  "sudu-ai",
  "miss-valentina",
  "devoverflow",
  "apspace",
] as const

const EXPECTED_STATUS: Record<
  WorkCardData["id"],
  { label: string; kind: WorkCardData["status"]["kind"] }
> = {
  zenfinance: { label: "Live app · Code is public", kind: "live" },
  aimis: { label: "Live demo · Code is public", kind: "live" },
  "sudu-ai": { label: "Company work · Code is private", kind: "private" },
  "miss-valentina": {
    label: "Archived, offline · Code is private",
    kind: "archived",
  },
  devoverflow: { label: "No live demo · Code is public", kind: "repo" },
  apspace: { label: "Self-hosted · Code is public", kind: "repo" },
}

describe("work-cards gallery contract", () => {
  it("keeps the curated order, tiers and aria-hidden indexes", () => {
    expect(workCards.map((card) => card.id)).toEqual(EXPECTED_ORDER)
    expect(workCards.map((card) => card.tier)).toEqual([
      "lead",
      "feature",
      "feature",
      "archive",
      "compact",
      "compact",
    ])
    expect(workCards.map((card) => card.group)).toEqual([
      "case-study",
      "case-study",
      "case-study",
      "case-study",
      "open-source",
      "open-source",
    ])
    expect(workCards.map((card) => card.index)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
    ])
  })

  it("every card maps to an existing manifest cover", () => {
    const ids = new Set(workCards.map((card) => card.id))
    expect(ids.size).toBe(workCards.length)

    for (const card of workCards) {
      expect(isProjectMediaKey(card.id)).toBe(true)
      expect(getProjectMedia(card.id).cover).toBeDefined()
      expect(card.deck.length).toBeGreaterThan(40)
      expect(card.deck.length).toBeLessThan(200)
    }
  })

  it("uses concise, factual status labels and kinds", () => {
    for (const card of workCards) {
      expect(card.status).toEqual(EXPECTED_STATUS[card.id])
      expect(card.status.label).not.toMatch(/undefined|null/i)
    }
  })

  it("role/stack metadata appears only on lead and feature cards", () => {
    for (const card of workCards) {
      if (card.tier === "lead" || card.tier === "feature") {
        expect(card.meta?.role).toBeTruthy()
        expect(card.meta?.stack).toBeTruthy()
      } else {
        expect(card.meta).toBeUndefined()
      }
    }
  })

  it("matches case-study facts, links and primary internal actions", () => {
    for (const card of workCards.filter(
      (entry) => entry.group === "case-study",
    )) {
      const study = getCaseStudy(card.id)
      expect(study).toBeDefined()
      expect(card.title).toBe(study?.name)
      expect(card.actions.length).toBeGreaterThanOrEqual(1)
      expect(card.actions.length).toBeLessThanOrEqual(2)

      const [primary, secondary] = card.actions
      expect(primary).toEqual({
        label: "Read case study",
        href: `/projects/${card.id}`,
        external: false,
      })

      const studyExternalHrefs = (study?.links ?? [])
        .filter((link) => link.kind === "external")
        .map((link) => link.href)

      if (secondary) {
        expect(secondary.external).toBe(true)
        expect(secondary.href).toMatch(/^https:\/\//)
        expect(studyExternalHrefs).toContain(secondary.href)
      }
    }
  })

  it("keeps open-source cards to one repo action with no dead demo links", () => {
    const allProjects = [...featuredProjects, ...communityProjects]

    for (const card of workCards.filter(
      (entry) => entry.group === "open-source",
    )) {
      const project = allProjects.find((entry) => entry.id === card.id)
      expect(project).toBeDefined()
      expect(card.title).toBe(project?.title)
      expect(card.actions).toHaveLength(1)

      const repoHrefs = (project?.links ?? [])
        .filter((link) => link.kind === "repo")
        .map((link) => link.href)
      const [action] = card.actions
      expect(action.external).toBe(true)
      expect(repoHrefs).toContain(action.href)
      expect(action.label).toBe("Source on GitHub")
    }

    const devoverflow = getWorkCard("devoverflow")
    expect(devoverflow.actions.map((action) => action.href)).toEqual([
      "https://github.com/notedwin-dev/dev_overflow_nextjs13",
    ])

    const apspace = getWorkCard("apspace")
    expect(apspace.actions.map((action) => action.href)).toEqual([
      "https://github.com/notedwin-dev/ApSpace-Discord-Bot",
    ])
  })

  it("uses canonical external domains and no legacy or local URLs", () => {
    const serialized = JSON.stringify(workCards)
    expect(serialized).not.toContain("notedwin.codes")
    expect(serialized).not.toContain("localhost")
    expect(serialized).not.toContain("127.0.0.1")

    const hrefs = workCards.flatMap((card) =>
      card.actions.map((action) => action.href),
    )
    expect(hrefs).toContain("https://www.sudu.ai")
    expect(hrefs).not.toContain("https://sudu.ai")
    expect(hrefs).toContain("https://finance.notedwin.dev")
    expect(hrefs).toContain("https://aimis.notedwin.dev")
  })

  it("keeps the archive card internal-only", () => {
    const archive = getWorkCard("miss-valentina")
    expect(archive.actions).toEqual([
      {
        label: "Read case study",
        href: "/projects/miss-valentina",
        external: false,
      },
    ])
  })

  it("looks up cards by id and rejects unknown ids", () => {
    for (const card of workCards) {
      expect(getWorkCard(card.id)).toBe(card)
    }
    expect(() =>
      getWorkCard("unknown" as unknown as WorkCardData["id"]),
    ).toThrow("Missing work card")
  })
})
