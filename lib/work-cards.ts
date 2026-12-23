import {
  getCaseStudy,
  type CaseStudy,
} from "@/lib/case-studies"
import {
  communityProjects,
  featuredProjects,
  type PortfolioProject,
} from "@/lib/featured-projects"

export type WorkCardTone = "ink" | "paper"
export type WorkCardGroup = "case-study" | "open-source"
export type WorkCardStatusKind = "live" | "private" | "archived" | "repo"

export interface WorkCardStatus {
  label: string
  kind: WorkCardStatusKind
}

export interface WorkCardMeta {
  role: string
  stack: string
}

export interface WorkCardAction {
  label: string
  href: string
  external: boolean
}

const CASE_STUDY_CARD_ORDER = [
  "zenfinance",
  "aimis",
  "sudu-ai",
  "miss-valentina",
  "apspace",
] as const

const OPEN_SOURCE_CARD_ORDER = ["devoverflow"] as const

export const WORK_CARD_IDS = [
  ...CASE_STUDY_CARD_ORDER,
  ...OPEN_SOURCE_CARD_ORDER,
] as const

export type WorkCardId = (typeof WORK_CARD_IDS)[number]

interface WorkCardLayout {
  deck: string
  meta: WorkCardMeta
}

const CASE_STUDY_LAYOUTS: Record<
  (typeof CASE_STUDY_CARD_ORDER)[number],
  WorkCardLayout
> = {
  zenfinance: {
    deck: "A personal finance tracker that keeps your data in your own Google Sheet, locked with a passkey. Gemini can help you understand your spending.",
    meta: {
      role: "Solo developer. I designed it and built the whole app.",
      stack: "React 19 · Vite · TypeScript · Google Sheets API",
    },
  },
  aimis: {
    deck: "Practise job interviews by voice with an AI interviewer. You get a score for each answer and can choose if recruiters can see your profile.",
    meta: {
      role: "Solo developer. I built the app, database and voice interview setup.",
      stack: "Next.js 16 · PostgreSQL · Prisma · LiveKit",
    },
  },
  "sudu-ai": {
    deck: "SuDu.AI is a company ERP system that connects to SQL Accounting and uses AI. I worked on it from April 2024 to February 2025 and led one of three teams building version 2.",
    meta: {
      role: "Full Stack Developer on the SuDu.AI team. I led one of three teams building version 2.",
      stack: "Vue.js · Node.js · TypeScript · PostgreSQL",
    },
  },
  "miss-valentina": {
    deck: "A Discord bot for roleplay servers, rebuilt in Node.js with 120+ commands and AI characters people can chat with.",
    meta: {
      role: "Freelance developer. I built and maintained the bot.",
      stack: "Node.js · Discord.js · Gemini API",
    },
  },
  apspace: {
    deck: "A Discord bot I built for APU students. It turns the public timetable feed into slash-command schedules, room lookups and empty-room search, packaged to self-host with Docker.",
    meta: {
      role: "Solo developer. I built the bot, timetable cache and command set.",
      stack: "Node.js · Discord.js · Prisma ORM · PostgreSQL",
    },
  },
}

const OPEN_SOURCE_LAYOUTS: Record<
  (typeof OPEN_SOURCE_CARD_ORDER)[number],
  WorkCardLayout
> = {
  devoverflow: {
    deck: "A question and answer site for developers. People can ask for help, post answers, vote and save posts to read later.",
    meta: {
      role: "Independent project. I built the app and database.",
      stack: "Next.js 13 · TypeScript · MongoDB · Clerk",
    },
  },
}

export interface WorkCard {
  id: WorkCardId
  title: string
  group: WorkCardGroup
  category: string
  /** Display index for the ledger, rendered aria-hidden. */
  index: string
  status: WorkCardStatus
  deck: string
  meta: WorkCardMeta
  /** Primary action first, optional secondary action second. */
  actions: readonly WorkCardAction[]
}

const ALL_PROJECTS: readonly PortfolioProject[] = [
  ...featuredProjects,
  ...communityProjects,
]

function formatIndex(position: number) {
  return String(position + 1).padStart(2, "0")
}

function sourceIsPublic(sourceLabel: string) {
  return sourceLabel.trim().toLowerCase().startsWith("public")
}

function getProductLink(study: CaseStudy) {
  return study.links.find(
    (link) =>
      link.kind === "external" &&
      !/github\.com/i.test(link.href) &&
      !/resume/i.test(link.href),
  )
}

function getCaseStudyStatus(study: CaseStudy): WorkCardStatus {
  const code = sourceIsPublic(study.sourceLabel)
    ? "Code is public"
    : "Code is private"

  if (study.statusTone === "archived") {
    return { kind: "archived", label: `Archived, offline · ${code}` }
  }

  if (study.statusTone === "public") {
    const productLink = getProductLink(study)
    if (!productLink) {
      const isSelfHosted = /self-hosted/i.test(study.statusLabel)
      return {
        kind: "repo",
        label: `${isSelfHosted ? "Self-hosted" : "No live demo"} · ${code}`,
      }
    }
    const isDemo = /demo/i.test(productLink.label)
    return {
      kind: "live",
      label: `${isDemo ? "Live demo" : "Live app"} · ${code}`,
    }
  }

  const isCompanyWork = /professional|company/i.test(study.category)
  return {
    kind: "private",
    label: `${isCompanyWork ? "Company work" : "Private work"} · ${code}`,
  }
}

function getCaseStudySecondaryAction(
  study: CaseStudy,
): WorkCardAction | undefined {
  const productLink = getProductLink(study)
  if (!productLink) return undefined

  const label = /live app/i.test(productLink.label)
    ? "Live app"
    : /live demo/i.test(productLink.label)
      ? "Live demo"
      : "Official site"

  return { label, href: productLink.href, external: true }
}

function buildCaseStudyCard(
  id: (typeof CASE_STUDY_CARD_ORDER)[number],
  position: number,
): WorkCard {
  const study = getCaseStudy(id)
  if (!study) {
    throw new Error(`Missing case study for work card: ${id}`)
  }

  const layout = CASE_STUDY_LAYOUTS[id]
  const secondary = getCaseStudySecondaryAction(study)
  const actions: WorkCardAction[] = [
    {
      label: "Read case study",
      href: `/projects/${study.slug}`,
      external: false,
    },
    ...(secondary ? [secondary] : []),
  ]

  return {
    id,
    title: study.name,
    group: "case-study",
    category: study.category,
    index: formatIndex(position),
    status: getCaseStudyStatus(study),
    deck: layout.deck,
    meta: layout.meta,
    actions,
  }
}

function getOpenSourceProject(id: (typeof OPEN_SOURCE_CARD_ORDER)[number]) {
  const project = ALL_PROJECTS.find((entry) => entry.id === id)
  if (!project) {
    throw new Error(`Missing featured project for work card: ${id}`)
  }
  return project
}

function buildOpenSourceCard(
  id: (typeof OPEN_SOURCE_CARD_ORDER)[number],
  position: number,
): WorkCard {
  const project = getOpenSourceProject(id)
  const layout = OPEN_SOURCE_LAYOUTS[id]
  const repoLink = project.links.find((link) => link.kind === "repo")

  if (!repoLink) {
    throw new Error(`Missing repository link for work card: ${id}`)
  }

  const isSelfHosted = /self-hosted/i.test(project.status.label)
  const code = "Code is public"
  const status: WorkCardStatus =
    project.status.kind === "archived"
      ? { kind: "archived", label: `Archived · ${code}` }
      : {
          kind: "repo",
          label: `${isSelfHosted ? "Self-hosted" : "No live demo"} · ${code}`,
        }

  return {
    id,
    title: project.title,
    group: "open-source",
    category:
      project.category === "community"
        ? "Community project"
        : "Independent project",
    index: formatIndex(position),
    status,
    deck: layout.deck,
    meta: layout.meta,
    actions: [
      { label: "View repository", href: repoLink.href, external: true },
    ],
  }
}

/**
 * Ordered index entries shared by the homepage Selected Work ledger and the
 * /projects index. Titles, categories, statuses, actions and membership derive
 * from lib/case-studies.ts and lib/featured-projects.ts; captions and media
 * provenance come from lib/project-media.ts.
 */
export const workCards: readonly WorkCard[] = [
  ...CASE_STUDY_CARD_ORDER.map((id, index) => buildCaseStudyCard(id, index)),
  ...OPEN_SOURCE_CARD_ORDER.map((id, offset) =>
    buildOpenSourceCard(id, CASE_STUDY_CARD_ORDER.length + offset),
  ),
]

export function getWorkCard(id: WorkCardId): WorkCard {
  const card = workCards.find((entry) => entry.id === id)
  if (!card) {
    throw new Error(`Missing work card: ${id}`)
  }
  return card
}
