import { describe, expect, it } from "vitest"
import { caseStudies, getCaseStudy } from "@/lib/case-studies"
import { communityProjects, featuredProjects } from "@/lib/featured-projects"
import { getProjectMedia, isProjectMediaKey } from "@/lib/project-media"
import { SITE_URL } from "@/lib/site"
import {
  getWorkCard,
  workCards,
  type WorkCardId,
} from "@/lib/work-cards"

const ALL_PROJECTS = [...featuredProjects, ...communityProjects]
const OPEN_SOURCE_PROJECTS = ALL_PROJECTS.filter(
  (project) => !caseStudies.some((study) => study.slug === project.id),
)
const AUTHORITATIVE_ORDER = [
  ...caseStudies.map((study) => study.slug),
  ...OPEN_SOURCE_PROJECTS.map((project) => project.id),
]

describe("work-cards gallery contract", () => {
  it("follows authoritative order and derives indexes and tiers", () => {
    expect(workCards.map((card) => card.id)).toEqual(AUTHORITATIVE_ORDER)
    expect(workCards.map((card) => card.index)).toEqual(
      workCards.map((_, index) => String(index + 1).padStart(2, "0")),
    )

    const caseStudyCards = workCards.filter(
      (card) => card.group === "case-study",
    )
    const openSourceCards = workCards.filter(
      (card) => card.group === "open-source",
    )

    expect(caseStudyCards).toHaveLength(caseStudies.length)
    expect(openSourceCards).toHaveLength(OPEN_SOURCE_PROJECTS.length)
    expect(caseStudyCards[0]?.tier).toBe("lead")
    expect(caseStudyCards[caseStudyCards.length - 1]?.tier).toBe("archive")
    expect(caseStudyCards.slice(1, -1).every((card) => card.tier === "feature")).toBe(
      true,
    )
    expect(openSourceCards.every((card) => card.tier === "compact")).toBe(true)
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

  it("derives status kinds and labels from authoritative project facts", () => {
    for (const card of workCards) {
      const study = getCaseStudy(card.id)

      if (study) {
        const expectedKind =
          study.statusTone === "public"
            ? "live"
            : study.statusTone === "archived"
              ? "archived"
              : "private"
        const expectedCode = study.sourceLabel
          .trim()
          .toLowerCase()
          .startsWith("public")
          ? "Code is public"
          : "Code is private"

        expect(card.status.kind).toBe(expectedKind)
        expect(card.status.label).toContain(expectedCode)

        if (expectedKind === "archived") {
          expect(card.status.label).toMatch(/^Archived, offline/)
        } else if (expectedKind === "live") {
          expect(card.status.label).toMatch(/^Live (app|demo)/)
        } else {
          expect(card.status.label).toMatch(/^(Company work|Private work)/)
        }
      } else {
        const project = ALL_PROJECTS.find((entry) => entry.id === card.id)
        expect(project).toBeDefined()
        expect(card.status.kind).toBe("repo")
        expect(card.status.label).toContain("Code is public")
        if (/self-hosted/i.test(project?.status.label ?? "")) {
          expect(card.status.label).toMatch(/^Self-hosted/)
        } else {
          expect(card.status.label).toMatch(/^No live demo/)
        }
      }

      expect(card.status.label).not.toMatch(/undefined|null/i)
    }
  })

  it("gives every gallery card role and stack metadata", () => {
    for (const card of workCards) {
      expect(card.meta.role.length).toBeGreaterThan(10)
      expect(card.meta.stack.length).toBeGreaterThan(10)
    }
  })

  it("derives case-study titles and actions from case-study links", () => {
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
        href: `/projects/${study?.slug}`,
        external: false,
      })

      const productLink = study?.links.find(
        (link) =>
          link.kind === "external" &&
          !/github\.com/i.test(link.href) &&
          !/resume/i.test(link.href),
      )

      if (productLink) {
        expect(secondary).toBeDefined()
        expect(secondary?.href).toBe(productLink.href)
        expect(secondary?.external).toBe(true)
        expect(secondary?.label).toMatch(/^(Live app|Live demo|Official site)$/)
      } else {
        expect(secondary).toBeUndefined()
      }
    }
  })

  it("derives open-source titles and single repo actions", () => {
    for (const card of workCards.filter(
      (entry) => entry.group === "open-source",
    )) {
      const project = OPEN_SOURCE_PROJECTS.find(
        (entry) => entry.id === card.id,
      )
      expect(project).toBeDefined()
      expect(card.title).toBe(project?.title)
      expect(card.actions).toHaveLength(1)

      const repoLink = project?.links.find((link) => link.kind === "repo")
      expect(repoLink).toBeDefined()
      expect(card.actions[0]).toEqual({
        label: "Source on GitHub",
        href: repoLink?.href,
        external: true,
      })
    }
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

    for (const card of workCards.filter(
      (entry) => entry.group === "case-study",
    )) {
      const primary = card.actions[0]
      expect(primary?.external).toBe(false)
      expect(primary?.href.startsWith("/projects/")).toBe(true)
      expect(primary?.href).not.toMatch(/^https?:\/\//)
      expect(primary?.href).not.toContain(SITE_URL)
    }
  })

  it("keeps visible card copy free of en and em dashes", () => {
    const copy = workCards
      .flatMap((card) => [
        card.title,
        card.status.label,
        card.deck,
        card.meta.role,
        card.meta.stack,
        ...card.actions.map((action) => action.label),
      ])
      .join("\n")

    expect(copy).not.toMatch(/[\u2013\u2014]/)
  })

  it("looks up cards by literal id and rejects unknown ids", () => {
    for (const card of workCards) {
      expect(getWorkCard(card.id as WorkCardId)).toBe(card)
    }
    expect(() =>
      getWorkCard("unknown" as unknown as WorkCardId),
    ).toThrow("Missing work card")
  })
})
