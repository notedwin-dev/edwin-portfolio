import { existsSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import {
  CONTRIBUTION_ICONS,
  GITHUB_PROFILE_URL,
  VISUAL_STEP_ICONS,
  caseStudies,
  getCaseStudy,
  getCaseStudyUrl,
} from "@/lib/case-studies"
import { getProjectMedia } from "@/lib/project-media"
import { parseInlineLinks } from "@/lib/inline-links"
import { TECH_BRAND_PATHS } from "@/lib/tech-brand-icons"
import {
  TECH_FALLBACK_ICON_KEYS,
  getTechIcon,
} from "@/lib/tech-icons"
import { SITE_URL, getProfile } from "@/lib/site"
import * as featuredProjectsModule from "@/lib/featured-projects"
import {
  communityProjects,
  featuredProjects,
} from "@/lib/featured-projects"

const EXPECTED_SLUGS = [
  "zenfinance",
  "aimis",
  "sudu-ai",
  "miss-valentina",
  "apspace",
]
const VALID_STATUS_TONES = ["private", "archived", "public"]
const VALID_LINK_KINDS = ["external", "internal", "download", "email"]
const KNOWN_INTERNAL_ROUTES = new Set(["/", "/projects"])

function isKnownInternalHref(href: string): boolean {
  const [pathname] = href.split(/[?#]/)
  if (KNOWN_INTERNAL_ROUTES.has(pathname)) return true
  if (EXPECTED_SLUGS.some((slug) => pathname === `/projects/${slug}`)) return true
  // Static files served from `public/` must exist on disk.
  if (!pathname.startsWith("/")) return false
  return existsSync(path.join(process.cwd(), "public", pathname.replace(/^\//, "")))
}

describe("case study content", () => {
  it("contains exactly the five published case studies", () => {
    expect(caseStudies.map((study) => study.slug)).toEqual(EXPECTED_SLUGS)
  })

  it("uses unique kebab-case slugs", () => {
    const slugs = caseStudies.map((study) => study.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    }
  })

  it("has unique meta titles and descriptions within sane lengths", () => {
    const titles = caseStudies.map((study) => study.metaTitle)
    const descriptions = caseStudies.map((study) => study.metaDescription)
    expect(new Set(titles).size).toBe(titles.length)
    expect(new Set(descriptions).size).toBe(descriptions.length)

    for (const study of caseStudies) {
      expect(study.metaTitle.length).toBeGreaterThan(10)
      expect(study.metaTitle.length).toBeLessThanOrEqual(100)
      expect(study.metaDescription.length).toBeGreaterThanOrEqual(50)
      expect(study.metaDescription.length).toBeLessThanOrEqual(220)
    }
  })

  it("fills every required metadata and content field", () => {
    for (const study of caseStudies) {
      expect(study.name.trim().length).toBeGreaterThan(0)
      expect(study.category.trim().length).toBeGreaterThan(0)
      expect(study.title.trim().length).toBeGreaterThan(0)
      expect(study.summary.trim().length).toBeGreaterThan(0)
      expect(study.role.trim().length).toBeGreaterThan(0)
      expect(study.dates.trim().length).toBeGreaterThan(0)
      expect(study.statusLabel.trim().length).toBeGreaterThan(0)
      expect(study.statusDetail.trim().length).toBeGreaterThan(0)
      expect(study.sourceLabel.trim().length).toBeGreaterThan(0)
      expect(study.sourceDetail.trim().length).toBeGreaterThan(0)
      expect(study.disclosure.trim().length).toBeGreaterThan(0)
      expect(VALID_STATUS_TONES).toContain(study.statusTone)
      expect(study.technologies.length).toBeGreaterThan(0)
      expect(study.sources.length).toBeGreaterThan(0)
      expect(study.overview.id).toBe("overview")
      expect(study.overview.heading.trim().length).toBeGreaterThan(0)
      expect(study.status.id).toBe("status")
      expect(study.status.heading.trim().length).toBeGreaterThan(0)
      expect(study.contributions.heading.trim().length).toBeGreaterThan(0)
      const hasContributionRows = Boolean(study.contributions.groups?.length)
      const hasContributionVisuals = Boolean(study.contributions.visuals)
      expect(hasContributionRows || hasContributionVisuals).toBe(true)
      for (const group of study.contributions.groups ?? []) {
        expect(group.label.trim().length).toBeGreaterThan(0)
        expect(group.items.length).toBeGreaterThan(0)
      }
      if (study.contributions.visuals) {
        const visuals = study.contributions.visuals
        expect(visuals.stats.length).toBeGreaterThan(0)
        expect(visuals.stages.items.length).toBeGreaterThan(0)
        expect(visuals.cards.items.length).toBeGreaterThan(0)
        for (const card of visuals.cards.items) {
          expect(CONTRIBUTION_ICONS).toContain(card.icon)
        }
      }
      expect(study.sections.length).toBeGreaterThan(0)
    }
  })

  it("has unique section ids within each study", () => {
    for (const study of caseStudies) {
      const ids = [study.overview, ...study.sections, study.status].map(
        (section) => section.id
      )
      expect(new Set(ids).size).toBe(ids.length)
      for (const id of ids) {
        expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      }
    }
  })

  it("references only valid, non-self related slugs without duplicates", () => {
    const slugSet = new Set(EXPECTED_SLUGS)
    for (const study of caseStudies) {
      expect(new Set(study.related).size).toBe(study.related.length)
      for (const relatedSlug of study.related) {
        expect(slugSet.has(relatedSlug)).toBe(true)
        expect(relatedSlug).not.toBe(study.slug)
      }
    }
  })

  it("uses valid link kinds and resolves internal links to known routes or files", () => {
    for (const study of caseStudies) {
      for (const link of study.links) {
        expect(VALID_LINK_KINDS).toContain(link.kind)
        expect(link.href.trim().length).toBeGreaterThan(0)
        if (link.kind === "external") {
          const url = new URL(link.href)
          expect(url.protocol).toBe("https:")
        }
        if (link.kind === "internal" || link.kind === "download") {
          expect(link.href.startsWith("/")).toBe(true)
          expect(isKnownInternalHref(link.href)).toBe(true)
        }
      }
    }
  })

  it("never references the legacy notedwin.codes domain", () => {
    const serialized = JSON.stringify(caseStudies)
    expect(serialized).not.toContain("notedwin.codes")
  })

  it("does not expose old Discord invite/OAuth links or GitBook for Miss Valentina", () => {
    const missValentina = getCaseStudy("miss-valentina")
    expect(missValentina).toBeDefined()
    const serialized = JSON.stringify(missValentina)
    expect(serialized).not.toMatch(/discord(?:app)?\.(?:gg|com)\/(?:invite|oauth2)/i)
    expect(serialized).not.toMatch(/discord\.com\/api\/oauth2/i)
    expect(serialized).not.toMatch(/discord\.gg/i)
    expect(serialized).not.toMatch(/gitbook\.(?:com|io|org)/i)
  })

  it("keeps Miss Valentina status respectful, concise and consistent", () => {
    const missValentina = getCaseStudy("miss-valentina")
    if (!missValentina) throw new Error("Expected Miss Valentina case study")
    const missValentinaCopy = JSON.stringify(missValentina)

    expect(missValentina.status.paragraphs).toEqual([
      "Miss Valentina is archived. The project is now offline and no longer maintained due to the passing of my client, Alex Lalonde, the owner of the bot and the individual client of this project.",
    ])
    expect(missValentina.statusLabel).toBe("Archived · Bot offline")
    expect(missValentina.statusDetail).toBe(
      "The bot is offline and no longer maintained."
    )
    expect(missValentina.sourceLabel).toBe("Private")
    expect(missValentina.sourceDetail).toBe("The source repository is private.")
    expect(missValentinaCopy.match(/Alex Lalonde/g)).toHaveLength(1)
    expect(missValentinaCopy).not.toMatch(/\u2014|\u2013/)
  })

  it("keeps Miss Valentina contributions concise and scannable", () => {
    const missValentina = getCaseStudy("miss-valentina")
    if (!missValentina) throw new Error("Expected Miss Valentina case study")
    const { contributions } = missValentina
    const groups = contributions.groups ?? []

    expect(contributions.heading).toBe("Contributions")
    expect(contributions.intro).toBe(
      "I worked on Miss Valentina as a freelance developer from February 2024 to March 2026."
    )
    expect(groups.map((group) => group.label)).toEqual([
      "Hands-on development",
      "Project context",
    ])
    expect(groups[0].items).toEqual([
      "I rebuilt the bot from Python to Node.js and expanded it to 120+ commands.",
      "I added Gemini AI personas with group chat and uploaded prompt files.",
      "I built consent-based Lovense API slash commands.",
      "I built Vibepool for cross-server synchronization across Discord servers.",
      "I helped the bot grow from 1,012 to 2,887+ servers.",
    ])
    expect(groups[1].items).toEqual([
      "The client owned the bot and its source code.",
      "The bot grew through partnerships and community work.",
    ])

    const contributionsCopy = JSON.stringify(contributions)
    expect(contributionsCopy).not.toContain(
      "What I built and the project context"
    )
    expect(contributionsCopy).not.toContain(
      "I worked on this as a freelance developer."
    )
    expect(contributionsCopy).not.toContain(
      "I built the command and interactive features"
    )
    expect(contributionsCopy).not.toContain(
      "The AI and hardware features rely on Google Gemini and Lovense."
    )
    expect(contributionsCopy).not.toMatch(/\u2014|\u2013/)
    for (const item of groups.flatMap((group) => group.items)) {
      expect(item.length).toBeLessThanOrEqual(90)
    }

    expect(missValentina.technologies).toEqual([
      "Node.js",
      "Discord.js",
      "JavaScript",
      "Gemini API",
      "Lovense API",
    ])
  })

  it("keeps prose factual without defensive source or privacy disclaimers", () => {
    const serialized = JSON.stringify(caseStudies)
    const defensivePatterns = [
      /There is no public demo/i,
      /The codebase is private and not linked here/i,
      /Implementation details are private/i,
      /Internal database schemas/i,
      /integration details are private/i,
      /dataset and benchmark details are not public/i,
      /cannot be shared or linked publicly/i,
      /I only share details/i,
      /split them here/i,
      /not relying on private numbers/i,
      /I do not link the backend/i,
      /only includes details I can share/i,
      /This page only documents/i,
      /Verified from/i,
      /repository history/i,
      /history confirms/i,
      /as reported on my resume/i,
      /my resume reports/i,
      /resume reports/i,
      /listed on my resume/i,
      /from my resume/i,
      /as listed on/i,
      /what the team shared/i,
    ]
    for (const pattern of defensivePatterns) {
      expect(serialized).not.toMatch(pattern)
    }
  })

  it("uses ERP system or ERP Web App wording instead of bare ERP in published case studies", () => {
    const serialized = JSON.stringify(caseStudies)
    expect(serialized).not.toMatch(/\bthe ERP\b(?!\s+(?:system|Web App))/i)
    expect(serialized).not.toMatch(/\bERP\b(?!\s+(?:system|Web App))/i)
  })

  it("frames SuDu.AI as a company project with team voice and Edwin's contributions", () => {
    const sudu = getCaseStudy("sudu-ai")
    if (!sudu) throw new Error("Expected SuDu.AI case study")
    const suduCopy = JSON.stringify(sudu)

    expect(sudu.category).toBe("Company project")
    expect(sudu.title).toBe("SuDu.AI case study: company ERP system work")
    expect(sudu.role).toBe("Full Stack Developer on the SuDu.AI team")
    expect(sudu.summary).toContain(
      "built by the team at SuDu AI (formerly A Serious Company)"
    )
    expect(sudu.summary).toContain("April 2024 to February 2025")
    expect(sudu.overview.paragraphs?.[0]).toMatch(
      /^SuDu\.AI is an ERP system built by the team at SuDu AI/
    )
    expect(sudu.overview.paragraphs?.[1]).toContain(
      "I joined the team as a Full Stack Developer"
    )
    expect(sudu.techNote).toBe("Tools the project used.")
    expect(suduCopy).not.toMatch(/\u2014|\u2013/)
    expect(suduCopy).not.toMatch(/\bthe ERP\b(?!\s+(?:system|Web App))/i)
    expect(suduCopy).not.toMatch(/\bERP\b(?!\s+(?:system|Web App))/i)
    expect(suduCopy).not.toMatch(
      /Verified from|repository history|history confirms/i
    )
    expect(suduCopy).not.toMatch(
      /my resume reports|as reported on my resume|listed on my resume|from my resume|resume reports|as listed on/i
    )
    expect(suduCopy).not.toMatch(
      /what the team shared|team shared|split them here|I only share|what I owned|Team and company context/i
    )
    expect(suduCopy).toContain(
      "Reviewed and merged 98 pull requests from teammates between July 2024 and January 2025"
    )

    expect(sudu.timeline?.intro).toBe(
      "Three stages with the SuDu.AI team from April 2024 to February 2025."
    )
    expect(sudu.timeline?.entries.map((entry) => entry.role)).toEqual([
      "Joining the team",
      "Shipping v1 with the team",
      "Leading one of three teams on v2",
    ])
    for (const entry of sudu.timeline?.entries ?? []) {
      expect(entry.location).toBeUndefined()
    }

    expect(sudu.contributions.heading).toBe("Contributions")
    expect(sudu.contributions.intro).toBe(
      "SuDu.AI was a company project built by product, design, QA and engineering teams. I joined as a Full Stack Developer from April 2024 to February 2025 and worked across the front end, backend and team leadership."
    )
    expect(sudu.contributions.groups).toBeUndefined()
    expect(sudu.contributions.visuals).toBeDefined()
  })

  it("keeps SuDu.AI backend and infrastructure scope with the team and project", () => {
    const sudu = getCaseStudy("sudu-ai")
    if (!sudu) throw new Error("Expected SuDu.AI case study")
    const suduCopy = JSON.stringify(sudu)
    const architecture = sudu.sections.find(
      (section) => section.id === "architecture"
    )
    if (!architecture) throw new Error("Expected architecture section")

    const overclaimPatterns = [
      /I built backend services/i,
      /I built two core ERP system modules/i,
      /Built the front end in Vue\.js with Bootstrap early on and backend services/i,
      /Core modules of the ERP system I delivered/i,
      /I built the Vue\.js front end/i,
      /I built the (?:core )?ERP system(?! modules)/i,
      /I used Prisma ORM/i,
      /Tools I used/i,
      /\bI used\b/i,
    ]
    for (const pattern of overclaimPatterns) {
      expect(suduCopy).not.toMatch(pattern)
    }
    expect(suduCopy).toContain(
      "The team built backend services with Node.js and Express.js."
    )
    expect(suduCopy).toContain(
      "The project used Prisma ORM, PostgreSQL, Redis, Docker, AWS Lightsail, AWS S3 and Git."
    )
    expect(suduCopy).toContain(
      "I worked on two core ERP system modules."
    )

    const flow = architecture.architectureFlow
    expect(flow?.summary).toContain("The SuDu.AI architecture the team built")
    const appNode = flow?.layers
      .find((layer) => layer.label === "Application")
      ?.nodes.find((node) => node.title === "Node.js and Express.js API")
    expect(appNode?.description).toBe(
      "The team built backend services with Node.js and Express.js. I moved 20 backend modules (175 files) from JavaScript to TypeScript using MVC."
    )
    const infraNode = flow?.layers
      .find((layer) => layer.label === "Infrastructure")
      ?.nodes.find((node) => node.title === "Docker on AWS Lightsail")
    expect(infraNode?.description).toBe(
      "The project deployed with Docker on AWS Lightsail, stored files in AWS S3 and used Git for version control."
    )

    const item = (title: string) =>
      architecture.items?.find((entry) => entry.title === title)
    expect(item("Express.js API and TypeScript MVC")?.body).toContain(
      "The team built the backend services with Node.js and Express.js and the core ERP system modules."
    )
    expect(item("Express.js API and TypeScript MVC")?.body).toContain(
      "My backend contribution was moving 20 backend modules (175 files)"
    )
    expect(item("Data and infrastructure")?.body).toBe(
      "The project used Prisma ORM, PostgreSQL, Redis, Docker, AWS Lightsail, AWS S3 and Git."
    )
  })

  it("renders SuDu.AI contributions as compact visual stats, stages and icon cards", () => {
    const sudu = getCaseStudy("sudu-ai")
    if (!sudu) throw new Error("Expected SuDu.AI case study")
    const visuals = sudu.contributions.visuals
    if (!visuals) throw new Error("Expected SuDu.AI contribution visuals")

    expect(
      visuals.stats.map((stat) => [stat.value, stat.label, stat.detail])
    ).toEqual([
      [
        "202",
        "reported issues fixed with the team",
        "With developers and QA before v1",
      ],
      [
        "98",
        "teammate pull requests reviewed and merged",
        "July 2024 to January 2025",
      ],
      ["20", "backend modules moved to TypeScript", "175 files using MVC"],
      ["90%", "less page load time", "Caching and API work"],
    ])
    expect(visuals.stages.heading).toBe("Three stages with the team")
    expect(visuals.stages.items.map((stage) => stage.title)).toEqual([
      "Front end and form layout",
      "v1 fixes and API speed",
      "v2 team lead and TypeScript",
    ])
    expect(visuals.cards.heading).toBe("Where I contributed")
    expect(visuals.cards.items.map((card) => card.title)).toEqual([
      "Reusable form layout",
      "Shared request helper",
      "Admin portal screens",
      "Business screens",
      "Sidebar, layout and PWA",
      "Error monitoring",
      "TypeScript MVC and API speed",
    ])
    expect(visuals.cards.items[0].link).toEqual({
      label: "See the form demos",
      href: "#form-layout-demo",
    })
    for (const card of visuals.cards.items) {
      expect(CONTRIBUTION_ICONS).toContain(card.icon)
      expect(card.title.length).toBeLessThanOrEqual(40)
      expect(card.body.length).toBeLessThanOrEqual(190)
      expect(card.body).not.toMatch(/\u2014|\u2013/)
      expect(card.body).toMatch(/^I (?:built|moved|added)/)
    }
    for (const stage of visuals.stages.items) {
      expect(stage.description.length).toBeLessThanOrEqual(140)
      expect(stage.description).toMatch(/^I /)
    }

    const contributionCopy = JSON.stringify(sudu.contributions)
    expect(contributionCopy).not.toMatch(/\bthe ERP\b(?!\s+(?:system|Web App))/i)
    expect(contributionCopy).not.toMatch(/\bERP\b(?!\s+(?:system|Web App))/i)
    expect(contributionCopy).toMatch(/company project/i)
    expect(contributionCopy).toMatch(/the team/i)
  })

  it("surfaces SuDu.AI form-page demos inline with the reusable form layout", () => {
    const sudu = getCaseStudy("sudu-ai")
    if (!sudu) throw new Error("Expected SuDu.AI case study")
    const architecture = sudu.sections.find(
      (section) => section.id === "architecture"
    )
    if (!architecture) throw new Error("Expected architecture section")
    const layoutItem = architecture.items?.find(
      (item) => item.title === "Reusable Vue form layout"
    )
    if (!layoutItem?.demo) throw new Error("Expected form layout demo")
    const { demo } = layoutItem

    expect(demo.id).toBe("form-layout-demo")
    expect(demo.eyebrow).toBe("Form pages")
    expect(demo.heading).toBe("Two forms built with the reusable layout")
    expect(demo.summary).toBe(
      "Local demo captures from December 2024, showing the same header, fields, tabs and actions in use."
    )
    expect(demo.galleryLink).toEqual({
      label: "Screenshots and prototype",
      href: "#gallery",
    })
    expect(demo.assets).toEqual([
      { asset: "gallery-form-page-2024.webp", label: "New Job Order form" },
      {
        asset: "gallery-form-layout-create-2024.webp",
        label: "Add User create form",
      },
    ])

    const media = getProjectMedia("sudu-ai")
    const galleryAssets = [media.cover, ...(media.gallery ?? [])]
    for (const entry of demo.assets) {
      const asset = galleryAssets.find((candidate) =>
        candidate.src.endsWith(`/${entry.asset}`)
      )
      expect(asset).toBeDefined()
      if (!asset) continue
      expect(asset.src).toBe(`/images/projects/sudu-ai/${entry.asset}`)
      expect(
        existsSync(
          path.join(process.cwd(), "public", asset.src.replace(/^\//, ""))
        )
      ).toBe(true)
      expect(asset.width / asset.height).toBeCloseTo(16 / 10, 2)
      expect(asset.alt.trim().length).toBeGreaterThan(20)
      expect(asset.caption).toMatch(/sanitized local demo capture/i)
      expect(asset.caption).toMatch(/December 2024/i)
    }
    expect(JSON.stringify(demo)).not.toMatch(/\u2014|\u2013/)
    expect(JSON.stringify(demo)).not.toMatch(/John Doe|src\\|\/src\//i)
  })

  it("keeps SuDu.AI public-safe without private names, paths, identifiers or internal links", () => {
    const sudu = getCaseStudy("sudu-ai")
    if (!sudu) throw new Error("Expected SuDu.AI case study")
    const suduCopy = JSON.stringify(sudu)
    const privatePatterns = [
      /John Doe/i,
      /@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/,
      /\b(?:src|app|components|server|client|prisma|migrations|api)[\\/][\w.-]+/i,
      /\/(?:src|app|components|server|client|prisma|migrations|api)\//i,
      /\.(?:vue|tsx|ts|jsx|prisma|sql)\b/i,
      /\b(?:PR|MR|issue|ticket)\s*#?\d+/i,
      /\b[A-Z]{2,}-\d+\b/,
      /\b[0-9a-f]{40}\b/,
      /\b(?:localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+)\b/i,
      /https?:\/\/(?!www\.sudu\.ai)/i,
      /[A-Za-z]:\\/,
    ]
    for (const pattern of privatePatterns) {
      expect(suduCopy).not.toMatch(pattern)
    }
  })

  it("keeps ZenFinance copy concise with linkable status URLs and clean tech names", () => {
    const zen = getCaseStudy("zenfinance")
    if (!zen) throw new Error("Expected ZenFinance case study")
    const zenCopy = JSON.stringify(zen)

    expect(zenCopy).not.toMatch(/\u2014|\u2013/)
    expect(zen.statusDetail).toBe(
      "Live at [finance.notedwin.dev](https://finance.notedwin.dev). I still maintain the app."
    )
    expect(zen.statusDetail).toContain("https://finance.notedwin.dev")
    expect(zen.sourceDetail).toBe(
      "Public frontend (MIT) and OAuth backend repositories on GitHub."
    )

    const statusParagraphs = (zen.status.paragraphs ?? []).join(" ")
    expect(statusParagraphs).toContain("https://finance.notedwin.dev")
    expect(statusParagraphs).toContain(
      "https://github.com/notedwin-dev/finance-tracker-app"
    )
    expect(statusParagraphs).toContain(
      "https://github.com/notedwin-dev/finance-tracker-app-backend"
    )
    expect(statusParagraphs).not.toContain(
      "The frontend repository is public and MIT-licensed"
    )
    expect(zenCopy).not.toContain(
      "Frontend and Express OAuth backend repositories are public; the frontend is MIT-licensed."
    )
    expect(zenCopy).not.toContain(
      "Live at finance.notedwin.dev. The frontend and OAuth backend repositories are public, and I still maintain the project."
    )

    expect(zen.contributions.heading).toBe("What I built")
    expect(zen.contributions.intro).toBe(
      "I designed and built ZenFinance as a solo project, and I still maintain it."
    )
    const zenGroups = zen.contributions.groups ?? []
    expect(zenGroups.map((group) => group.label)).toEqual([
      "What I built",
      "Services it uses",
    ])
    expect(zenGroups[0].items).toHaveLength(6)
    expect(zenGroups[1].items).toHaveLength(2)
    for (const item of zenGroups.flatMap((group) => group.items)) {
      expect(item.length).toBeLessThanOrEqual(120)
      expect(item).not.toMatch(/[\u2014\u2013]/)
    }
    expect(zenCopy).not.toContain(
      "ZenFinance is a solo project. I built the product, and it relies on a few external services."
    )

    expect(zen.technologies).toEqual([
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Google Sheets API",
      "Google Drive API",
      "Google OAuth",
      "Express",
      "Gemini",
      "Chart.js",
      "React Router",
      "Web Crypto",
      "WebAuthn",
      "PWA",
      "Vitest",
    ])
    expect(zen.technologies.join(" ")).not.toMatch(
      /React 19|Tailwind CSS v4|Google OAuth 2\.0|Express\.js|Web Crypto API|WebAuthn \/ Passkeys|Google Drive Picker|Gemini API/
    )
  })

  it("frames SuDu.AI status as earlier work while noting the product is still running", () => {
    const sudu = getCaseStudy("sudu-ai")
    if (!sudu) throw new Error("Expected SuDu.AI case study")
    const suduCopy = JSON.stringify(sudu)
    const statusParagraphs = (sudu.status.paragraphs ?? []).join(" ")

    expect(statusParagraphs).toContain(
      "I worked at SuDu AI (formerly A Serious Company) in Kuala Lumpur from April 2024 to February 2025."
    )
    expect(statusParagraphs).toMatch(/product has changed since then/i)
    expect(statusParagraphs).toMatch(
      /some details may differ from what the team built at the time/i
    )
    expect(statusParagraphs).not.toContain("This case study is based on")
    expect(sudu.statusDetail).toBe(
      "SuDu.AI is still running and available at [www.sudu.ai](https://www.sudu.ai)."
    )
    expect(sudu.sourceDetail).toBe(
      "A company project at SuDu AI. The source code is private."
    )
    expect(sudu.sources).toContain(
      "My work at SuDu AI (formerly A Serious Company) from April 2024 to February 2025"
    )
    expect(sudu.sources).toContain(
      "Official SuDu.AI product site: [www.sudu.ai](https://www.sudu.ai)"
    )
    expect(sudu.disclosure).toMatch(/my work at SuDu AI/i)
    expect(sudu.disclosure).toMatch(/product has changed since my time there/i)

    expect(suduCopy).not.toContain("SuDu.AI is professional work I did for")
    expect(suduCopy).not.toContain("I did this work for SuDu AI")
    expect(suduCopy).not.toContain("The source repository is private.")
  })

  it("uses tailored contribution groups and keeps every group populated", () => {
    for (const study of caseStudies) {
      const labels = (study.contributions.groups ?? []).map(
        (group) => group.label
      )
      expect(new Set(labels).size).toBe(labels.length)
    }

    const aimis = getCaseStudy("aimis")
    if (!aimis) throw new Error("Expected AIMIS case study")
    expect(aimis.contributions.intro).toBeUndefined()
    expect((aimis.contributions.groups ?? []).map((group) => group.label)).toEqual([
      "Product and experience",
      "Interview and AI",
      "Security and privacy",
      "Quality and operations",
    ])
  })

  it("defines visual flows with valid icons, steps, and plain copy", () => {
    let flowCount = 0
    for (const study of caseStudies) {
      for (const section of [study.overview, ...study.sections, study.status]) {
        if (!section.steps) continue
        flowCount += 1
        expect(section.steps.title.trim().length).toBeGreaterThan(0)
        expect(section.steps.steps.length).toBeGreaterThanOrEqual(3)
        for (const step of section.steps.steps) {
          expect(VISUAL_STEP_ICONS).toContain(step.icon)
          expect(step.title.trim().length).toBeGreaterThan(0)
          expect(step.description.trim().length).toBeGreaterThan(0)
        }
      }
    }
    expect(flowCount).toBe(7)

    const aimis = getCaseStudy("aimis")
    const aimisIds = aimis?.sections
      .filter((section) => section.steps)
      .map((section) => section.id)
    expect(aimisIds).toEqual(["providers", "evaluation", "privacy"])

    const apspace = getCaseStudy("apspace")
    const apspaceIds = apspace?.sections
      .filter((section) => section.steps)
      .map((section) => section.id)
    expect(apspaceIds).toEqual(["architecture"])
    const apspaceFlow = apspace?.sections.find(
      (section) => section.id === "architecture"
    )?.steps
    expect(apspaceFlow?.title).toBe("Timetable request and cache flow")
    expect(apspaceFlow?.steps.map((step) => step.icon)).toEqual([
      "message",
      "list",
      "database",
      "download",
      "send",
    ])
  })

  it("parses only https markdown links in status and source copy", () => {
    for (const study of caseStudies) {
      const linkFields = [
        study.statusDetail,
        study.sourceDetail,
        ...(study.status.paragraphs ?? []),
        ...study.sources,
      ]
      for (const field of linkFields) {
        const tokens = parseInlineLinks(field)
        for (const token of tokens) {
          if (token.type !== "link") continue
          expect(token.href.startsWith("https://")).toBe(true)
          expect(new URL(token.href).protocol).toBe("https:")
        }
        const withoutMarkdown = field.replace(/\[[^\]]+\]\(https:\/\/[^)]+\)/g, "")
        expect(withoutMarkdown).not.toMatch(/https?:\/\/(?:www\.)?[a-z0-9.-]+/i)
        expect(withoutMarkdown).not.toMatch(/(?<![a-z0-9.-])www\.[a-z0-9.-]+/i)
      }
    }

    const aimis = getCaseStudy("aimis")
    expect(aimis?.sourceDetail).toBe(
      "GitHub: [notedwin-dev/ai-mock-interview](https://github.com/notedwin-dev/ai-mock-interview)."
    )
    expect(aimis?.statusDetail).toContain(
      "[aimis.notedwin.dev](https://aimis.notedwin.dev)"
    )
    expect(aimis?.statusDetail).toContain(
      "[repository](https://github.com/notedwin-dev/ai-mock-interview)"
    )
  })

  it("keeps every study copy free of em and en dashes", () => {
    for (const study of caseStudies) {
      expect(JSON.stringify(study)).not.toMatch(/\u2014|\u2013/)
    }
  })

  it("maps every listed technology to a brand mark or a fallback icon", () => {
    for (const study of caseStudies) {
      for (const technology of study.technologies) {
        const resolved = getTechIcon(technology)
        if (resolved.kind === "brand") {
          expect(TECH_BRAND_PATHS[resolved.id].length).toBeGreaterThan(20)
        } else {
          expect(TECH_FALLBACK_ICON_KEYS).toContain(resolved.id)
        }
      }
    }

    expect(getTechIcon("AES-256-GCM")).toEqual({
      kind: "fallback",
      id: "lock",
    })
    expect(getTechIcon("Next.js 16")).toEqual({
      kind: "brand",
      id: "nextdotjs",
    })
    expect(getTechIcon("Tailwind CSS v4")).toEqual({
      kind: "brand",
      id: "tailwindcss",
    })
    expect(getTechIcon("LiveKit Agents")).toEqual({
      kind: "brand",
      id: "livekit",
    })
    expect(getTechIcon("WebAuthn / Passkeys")).toEqual({
      kind: "fallback",
      id: "key-round",
    })
    expect(getTechIcon("Unknown tool")).toEqual({
      kind: "fallback",
      id: "layers",
    })

    const expectedTechIcons: Array<[string, ReturnType<typeof getTechIcon>]> = [
      ["React", { kind: "brand", id: "react" }],
      ["Vite", { kind: "brand", id: "vite" }],
      ["TypeScript", { kind: "brand", id: "typescript" }],
      ["Tailwind CSS", { kind: "brand", id: "tailwindcss" }],
      ["Google Sheets API", { kind: "brand", id: "googlesheets" }],
      ["Google Drive API", { kind: "brand", id: "googledrive" }],
      ["Google OAuth", { kind: "brand", id: "google" }],
      ["Express", { kind: "brand", id: "express" }],
      ["Gemini", { kind: "brand", id: "googlegemini" }],
      ["Chart.js", { kind: "brand", id: "chartdotjs" }],
      ["React Router", { kind: "brand", id: "reactrouter" }],
      ["Web Crypto", { kind: "fallback", id: "lock" }],
      ["WebAuthn", { kind: "fallback", id: "key-round" }],
      ["PWA", { kind: "fallback", id: "smartphone" }],
      ["Vitest", { kind: "brand", id: "vitest" }],
      ["Node.js", { kind: "brand", id: "nodedotjs" }],
      ["Discord.js", { kind: "brand", id: "discorddotjs" }],
      ["JavaScript", { kind: "brand", id: "javascript" }],
      ["Gemini API", { kind: "brand", id: "googlegemini" }],
      ["Lovense API", { kind: "fallback", id: "usb" }],
      ["Vue.js", { kind: "brand", id: "vuedotjs" }],
      ["Bootstrap", { kind: "brand", id: "bootstrap" }],
      ["Prisma ORM", { kind: "brand", id: "prisma" }],
      ["PostgreSQL", { kind: "brand", id: "postgresql" }],
      ["Redis", { kind: "brand", id: "redis" }],
      ["Docker", { kind: "brand", id: "docker" }],
      ["AWS Lightsail", { kind: "brand", id: "amazonaws" }],
      ["AWS S3", { kind: "brand", id: "amazons3" }],
      ["Git", { kind: "brand", id: "git" }],
      ["Auth.js v5", { kind: "fallback", id: "shield-check" }],
      ["Argon2id", { kind: "fallback", id: "hash" }],
      ["WebRTC", { kind: "fallback", id: "radio" }],
      ["Vercel", { kind: "brand", id: "vercel" }],
    ]
    for (const [technology, expected] of expectedTechIcons) {
      expect(getTechIcon(technology)).toEqual(expected)
    }

    const apspace = getCaseStudy("apspace")
    expect(
      apspace?.technologies.map((technology) => getTechIcon(technology))
    ).toEqual([
      { kind: "brand", id: "nodedotjs" },
      { kind: "brand", id: "discorddotjs" },
      { kind: "brand", id: "javascript" },
      { kind: "brand", id: "prisma" },
      { kind: "brand", id: "postgresql" },
      { kind: "brand", id: "docker" },
    ])
  })

  it("gives ApSpace its own public case study with verified facts and no personal timetable data", () => {
    const apspace = getCaseStudy("apspace")
    if (!apspace) throw new Error("Expected ApSpace case study")
    const apspaceCopy = JSON.stringify(apspace)
    const repoUrl = "https://github.com/notedwin-dev/ApSpace-Discord-Bot"

    expect(apspace.name).toBe("ApSpace")
    expect(apspace.statusTone).toBe("public")
    expect(apspace.statusLabel).toBe("Public source · Self-hosted")
    expect(apspace.dates).toBe("Jun 2025 to May 2026")
    expect(apspace.statusDetail).toContain(repoUrl)
    expect(apspace.sourceDetail).toContain(repoUrl)
    expect(apspace.sourceDetail).toMatch(/MIT/)
    expect(apspace.links).toHaveLength(1)
    expect(apspace.links[0]).toMatchObject({
      href: repoUrl,
      kind: "external",
    })
    expect(apspace.technologies).toEqual([
      "Node.js",
      "Discord.js",
      "JavaScript",
      "Prisma ORM",
      "PostgreSQL",
      "Docker",
    ])
    expect(apspace.related).toEqual(["miss-valentina", "zenfinance", "aimis"])
    expect(getCaseStudy("miss-valentina")?.related).toContain("apspace")
    expect(getCaseStudy("zenfinance")?.related).toContain("apspace")
    expect(getCaseStudy("aimis")?.related).toContain("apspace")

    expect(apspaceCopy).not.toMatch(/\u2014|\u2013/)
    expect(apspaceCopy).not.toMatch(
      /APU2F2502SE|Group G1|notedwin\.music|@gmail\.com/i
    )
    expect(apspaceCopy).not.toMatch(/rate[- ]limit|buffered|server alerts/i)
    expect(apspaceCopy).toMatch(/no automated test suite/i)
    expect(apspaceCopy).not.toMatch(/\bJest\b|\bESLint\b/)
    expect(apspaceCopy).toMatch(/server\.id/)
    expect(apspaceCopy).toMatch(/server\.serverId/)
    expect(apspaceCopy).toMatch(
      /guild lookup skips those sends|exits before sending channel embeds or DMs/i
    )
    expect(communityProjects.map((project) => project.id)).not.toContain(
      "apspace"
    )

    expect(apspace.statusDetail).toBe(
      "Public on GitHub at [notedwin-dev/ApSpace-Discord-Bot](https://github.com/notedwin-dev/ApSpace-Discord-Bot) with no hosted instance. Server owners run their own copy with a Discord bot token and a PostgreSQL database."
    )
    expect(apspace.sourceDetail).toBe(
      "MIT-licensed source on GitHub: [notedwin-dev/ApSpace-Discord-Bot](https://github.com/notedwin-dev/ApSpace-Discord-Bot)."
    )
    expect(apspace.sources[0]).toBe(
      "Public GitHub repository: [notedwin-dev/ApSpace-Discord-Bot](https://github.com/notedwin-dev/ApSpace-Discord-Bot)"
    )

    expect((apspace.contributions.groups ?? []).map((group) => group.label)).toEqual([
      "Bot and features",
      "What the project relies on",
    ])
    expect(apspace.contributions).not.toHaveProperty("individual")
    expect(apspace.contributions).not.toHaveProperty("team")
    for (const item of (apspace.contributions.groups ?? []).flatMap(
      (group) => group.items
    )) {
      expect(item.length).toBeLessThanOrEqual(140)
      expect(item).not.toMatch(/[\u2014\u2013]/)
    }
  })

  it("resolves studies and canonical URLs via helpers", () => {
    for (const slug of EXPECTED_SLUGS) {
      const study = getCaseStudy(slug)
      expect(study?.slug).toBe(slug)
      expect(getCaseStudyUrl(slug)).toBe(`${SITE_URL}/projects/${slug}`)
    }
    expect(getCaseStudy("does-not-exist")).toBeUndefined()
  })

  it("derives the GitHub profile URL from the shared profile registry", () => {
    expect(GITHUB_PROFILE_URL).toBe(getProfile("github").url)
    expect(GITHUB_PROFILE_URL).toBe("https://github.com/notedwin-dev")
  })
})

describe("featured and community project data", () => {
  it("exports only the verified featured and community lists", () => {
    expect("caseStudyProjects" in featuredProjectsModule).toBe(false)
    expect(featuredProjects.map((project) => project.id)).toEqual([
      "zenfinance",
      "aimis",
      "devoverflow",
    ])
    expect(communityProjects.map((project) => project.id)).toEqual([])
  })

  it("links only current destinations without legacy docs or unverified demos", () => {
    const projects = [...featuredProjects, ...communityProjects]
    for (const project of projects) {
      expect(project.links.length).toBeGreaterThan(0)
      for (const link of project.links) {
        expect(link.label.trim().length).toBeGreaterThan(0)
        expect(link.href.trim().length).toBeGreaterThan(0)
        if (link.kind === "case-study") {
          expect(link.href).toMatch(/^\/projects\/[a-z0-9-]+$/)
          const slug = link.href.replace("/projects/", "")
          expect(getCaseStudy(slug)?.slug).toBe(slug)
        } else {
          const url = new URL(link.href)
          expect(url.protocol).toBe("https:")
        }
        expect(link.href).not.toMatch(/gitbook\.(?:com|io|org)/i)
        expect(link.href).not.toMatch(/notedwin\.codes/i)
        expect(link.href).not.toMatch(/discord(?:app)?\.(?:gg|com)\/(?:invite|oauth2)/i)
      }
    }

    const devoverflow = featuredProjects.find(
      (project) => project.id === "devoverflow"
    )
    expect(devoverflow?.status.kind).toBe("repo")
    expect(devoverflow?.status.label).toMatch(/live demo unavailable/i)
    expect(devoverflow?.links.map((link) => link.kind)).toEqual(["repo"])

    const suduAi = getCaseStudy("sudu-ai")
    expect(
      suduAi?.links.some(
        (link) =>
          link.kind === "external" &&
          link.href === "https://www.sudu.ai"
      )
    ).toBe(true)
  })
})
