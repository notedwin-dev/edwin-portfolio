import type { ProjectMediaKey } from "@/lib/project-media"

export type WorkCardTone = "ink" | "paper"
export type WorkCardTier = "lead" | "feature" | "archive" | "compact"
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

export interface WorkCard {
  id: ProjectMediaKey
  title: string
  tier: WorkCardTier
  group: WorkCardGroup
  /** Display index for the gallery, rendered aria-hidden. */
  index: string
  status: WorkCardStatus
  deck: string
  meta?: WorkCardMeta
  /** Primary action first, optional secondary action second. */
  actions: readonly WorkCardAction[]
}

/**
 * Curated, ordered gallery cards shared by the homepage Selected Work section
 * and the /projects index. Facts mirror lib/case-studies.ts and
 * lib/featured-projects.ts; captions and media provenance come from
 * lib/project-media.ts. Contract tests guard statuses, destinations and order.
 */
export const workCards: readonly WorkCard[] = [
  {
    id: "zenfinance",
    title: "ZenFinance",
    tier: "lead",
    group: "case-study",
    index: "01",
    status: { label: "Live app · Code is public", kind: "live" },
    deck: "A personal finance tracker I built for myself. Your data stays in your own Google Sheet and is locked with a passkey. Gemini can help you understand your spending.",
    meta: {
      role: "Solo developer. I designed it and built the whole app.",
      stack: "React 19 · Vite · TypeScript · Google Sheets API",
    },
    actions: [
      { label: "Read case study", href: "/projects/zenfinance", external: false },
      { label: "Live app", href: "https://finance.notedwin.dev", external: true },
    ],
  },
  {
    id: "aimis",
    title: "AIMIS",
    tier: "feature",
    group: "case-study",
    index: "02",
    status: { label: "Live demo · Code is public", kind: "live" },
    deck: "Practise job interviews by voice with an AI interviewer. You get a score for each answer and can choose if recruiters can see your profile.",
    meta: {
      role: "Solo developer. I built the app, the database and the voice interview setup for my final-year project.",
      stack: "Next.js 16 · PostgreSQL · Prisma · LiveKit",
    },
    actions: [
      { label: "Read case study", href: "/projects/aimis", external: false },
      { label: "Live demo", href: "https://aimis.notedwin.dev", external: true },
    ],
  },
  {
    id: "sudu-ai",
    title: "SuDu.AI",
    tier: "feature",
    group: "case-study",
    index: "03",
    status: { label: "Company work · Code is private", kind: "private" },
    deck: "I worked on SuDu.AI, a business app that connects to SQL Accounting and uses AI. I led one of three teams building version 2.",
    meta: {
      role: "Full Stack Developer. I led one of three teams building version 2.",
      stack: "Vue.js · Node.js · TypeScript · PostgreSQL",
    },
    actions: [
      { label: "Read case study", href: "/projects/sudu-ai", external: false },
      { label: "Official site", href: "https://www.sudu.ai", external: true },
    ],
  },
  {
    id: "miss-valentina",
    title: "Miss Valentina",
    tier: "archive",
    group: "case-study",
    index: "04",
    status: {
      label: "Archived, offline · Code is private",
      kind: "archived",
    },
    deck: "A Discord bot for roleplay servers, rebuilt from scratch with more than 120 commands and AI characters people can chat with.",
    actions: [
      {
        label: "Read case study",
        href: "/projects/miss-valentina",
        external: false,
      },
    ],
  },
  {
    id: "devoverflow",
    title: "DevOverflow",
    tier: "compact",
    group: "open-source",
    index: "05",
    status: { label: "No live demo · Code is public", kind: "repo" },
    deck: "A question and answer site for developers. People can ask for help, post answers, vote and save posts to read later.",
    actions: [
      {
        label: "Source on GitHub",
        href: "https://github.com/notedwin-dev/dev_overflow_nextjs13",
        external: true,
      },
    ],
  },
  {
    id: "apspace",
    title: "ApSpace Discord Bot",
    tier: "compact",
    group: "open-source",
    index: "06",
    status: { label: "Self-hosted · Code is public", kind: "repo" },
    deck: "A Discord bot I made for APU students. It sends class timetables, answers timetable questions and helps find empty rooms.",
    actions: [
      {
        label: "Source on GitHub",
        href: "https://github.com/notedwin-dev/ApSpace-Discord-Bot",
        external: true,
      },
    ],
  },
]

export function getWorkCard(id: WorkCard["id"]): WorkCard {
  const card = workCards.find((entry) => entry.id === id)
  if (!card) {
    throw new Error(`Missing work card: ${id}`)
  }
  return card
}
