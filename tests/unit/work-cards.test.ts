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

describe("work-cards ledger contract", () => {
  it("follows authoritative order and derives indexes and groups", () => {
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
    expect(workCards.slice(0, caseStudyCards.length)).toEqual(caseStudyCards)
    expect(workCards.slice(caseStudyCards.length)).toEqual(openSourceCards)
    expect(workCards.every((card) => !("tier" in card))).toBe(true)
  })

  it("derives group categories from authoritative project data", () => {
    for (const card of workCards) {
      const study = getCaseStudy(card.id)

      if (study) {
        expect(card.category).toBe(study.category)
      } else {
        const project = OPEN_SOURCE_PROJECTS.find(
          (entry) => entry.id === card.id,
        )
        expect(card.category).toBe(
          project?.category === "community"
            ? "Community project"
            : "Independent project",
        )
      }
    }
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
        const productLink = study.links.find(
          (link) =>
            link.kind === "external" &&
            !/github\.com/i.test(link.href) &&
            !/resume/i.test(link.href),
        )
        const expectedKind =
          study.statusTone === "public"
            ? productLink
              ? "live"
              : "repo"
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
        } else if (expectedKind === "repo") {
          expect(card.status.label).toMatch(/^Self-hosted/)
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

  it("gives every ledger row role and stack metadata", () => {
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
        label: "View repository",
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

  it("keeps visible ledger copy free of en and em dashes", () => {
    const copy = workCards
      .flatMap((card) => [
        card.title,
        card.category,
        card.status.label,
        card.deck,
        card.meta.role,
        card.meta.stack,
        ...card.actions.map((action) => action.label),
      ])
      .join("\n")

    expect(copy).not.toMatch(/[\u2013\u2014]/)
  })

  it("lists ApSpace once as the final case-study card without a hosted demo action", () => {
    const apspaceCards = workCards.filter((card) => card.id === "apspace")
    expect(apspaceCards).toHaveLength(1)

    const card = getWorkCard("apspace" as WorkCardId)
    expect(card).toMatchObject({
      id: "apspace",
      title: "ApSpace",
      group: "case-study",
      category: "Community project",
      index: "05",
      status: { kind: "repo", label: "Self-hosted · Code is public" },
      actions: [
        { label: "Read case study", href: "/projects/apspace", external: false },
      ],
      meta: {
        role: "Solo developer. I built the bot, timetable cache and command set.",
        stack: "Node.js · Discord.js · Prisma ORM · PostgreSQL",
      },
    })
    expect(card.deck).toMatch(/Discord bot I built for APU students/i)
    expect(workCards.map((entry) => entry.id)).toEqual([
      "zenfinance",
      "aimis",
      "sudu-ai",
      "miss-valentina",
      "apspace",
      "devoverflow",
    ])
    expect(
      workCards
        .filter((entry) => entry.group === "open-source")
        .map((entry) => entry.id)
    ).toEqual(["devoverflow"])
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
