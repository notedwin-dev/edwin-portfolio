export type ProjectCategory = "independent" | "case-study" | "community"

export type ProjectStatusKind = "live" | "repo" | "professional" | "archived"

export interface ProjectStatus {
  label: string
  kind: ProjectStatusKind
}

export interface ProjectLink {
  label: string
  href: string
  kind: "case-study" | "demo" | "repo" | "site" | "docs"
}

export interface PortfolioProject {
  id: string
  title: string
  category: ProjectCategory
  status: ProjectStatus
  purpose: string
  role: string
  technicalChoices: string[]
  stack: string[]
  links: ProjectLink[]
}

/**
 * Verified independent projects. Every claim here was checked against the
 * public repository (README, source, commit history) and live HTTP responses
 * (December 2026). DevOverflow's hosted demo returned HTTP 401 with a Clerk
 * interstitial, so only its public repository is linked.
 */
export const featuredProjects: PortfolioProject[] = [
  {
    id: "zenfinance",
    title: "ZenFinance",
    category: "independent",
    status: { label: "Live app · Public source", kind: "live" },
    purpose:
      "A personal finance tracker that keeps your data in your own Google Sheet. It tracks accounts and spending, sets savings goals, imports bank statements and offers optional AI that asks before changing anything.",
    role: "Solo developer. I designed the product and built the React front end, the Google OAuth backend, encryption and offline sync.",
    technicalChoices: [
      "Data stays in your own Google Sheets, with local storage for offline use and a small Express OAuth 2.0 backend that keeps the Google client secret off the browser.",
      "Sensitive details are encrypted in the browser with AES-GCM through Web Crypto. A password-derived key and WebAuthn passkeys unlock the vault.",
      "Google Gemini for streaming insights, reading PDF and image bank statements, and context-aware suggestions.",
    ],
    stack: [
      "React 19",
      "Vite",
      "TypeScript",
      "Tailwind CSS v4",
      "Google Sheets API",
      "Gemini API",
      "Web Crypto",
      "WebAuthn",
    ],
    links: [
      {
        label: "Read the ZenFinance case study",
        href: "/projects/zenfinance",
        kind: "case-study",
      },
      { label: "Live app", href: "https://finance.notedwin.dev", kind: "demo" },
      {
        label: "Frontend source",
        href: "https://github.com/notedwin-dev/finance-tracker-app",
        kind: "repo",
      },
      {
        label: "Backend source",
        href: "https://github.com/notedwin-dev/finance-tracker-app-backend",
        kind: "repo",
      },
    ],
  },
  {
    id: "aimis",
    title: "AIMIS: AI Mock Interview Simulator",
    category: "independent",
    status: { label: "Live demo · Public repository", kind: "live" },
    purpose:
      "A mock interview app where you practise job interviews with an AI interviewer by voice or text, then get a feedback report. Recruiters can only find you if you choose to make your profile public.",
    role: "Solo developer for my final-year project. I designed and built the full-stack app, database schema, AI provider integrations and LiveKit voice agent worker.",
    technicalChoices: [
      "Candidates can bring their own AI keys for speech recognition, the interviewer model, text-to-speech and scoring. Keys are encrypted at rest with AES-256-GCM.",
      "Live voice interviews use LiveKit WebRTC rooms and an AI agent worker, with live transcripts, follow-up questions and a typed-answer option.",
      "Feedback is scored 0 to 5 across five criteria and three evaluation styles. Weighted scores are calculated on the server with Next.js App Router, PostgreSQL, Prisma and Auth.js sessions.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL 17",
      "Prisma 7",
      "LiveKit",
      "Vercel AI SDK",
      "Tailwind CSS v4",
    ],
    links: [
      {
        label: "Read the AIMIS case study",
        href: "/projects/aimis",
        kind: "case-study",
      },
      { label: "Live demo", href: "https://aimis.notedwin.dev", kind: "demo" },
      {
        label: "Source code",
        href: "https://github.com/notedwin-dev/ai-mock-interview",
        kind: "repo",
      },
    ],
  },
  {
    id: "devoverflow",
    title: "DevOverflow",
    category: "independent",
    status: {
      label: "Public repository · Live demo unavailable · Last active 2023",
      kind: "repo",
    },
    purpose:
      "A Stack Overflow-style community Q&A application where developers ask, answer, vote on and bookmark programming questions.",
    role: "Independent project. I built the full app, including the MongoDB data models, server actions, Clerk authentication and responsive interface.",
    technicalChoices: [
      "Next.js 13 App Router with server actions covering questions, answers, voting, views, tags, search and saved collections.",
      "MongoDB with Mongoose models for users, questions, answers, tags and interactions, plus Clerk authentication and webhooks.",
      "Tailwind CSS with shadcn/ui components, light/dark theming and a rich-text editor for question content.",
    ],
    stack: [
      "Next.js 13",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Clerk",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    links: [
      {
        label: "Source code",
        href: "https://github.com/notedwin-dev/dev_overflow_nextjs13",
        kind: "repo",
      },
    ],
  },
]

/**
 * Community and open-source work. Public source, self-hosted, no hosted demo.
 */
export const communityProjects: PortfolioProject[] = [
  {
    id: "apspace",
    title: "ApSpace Discord Bot",
    category: "community",
    status: { label: "Public repository · Self-hosted (no hosted demo)", kind: "repo" },
    purpose:
      "A Discord bot that brings APU auto-scheduled timetables into Discord servers, with daily and weekly notifications, timetable queries and an empty-room finder.",
    role: "Independent community project. I built the bot, database model and notification scheduling for APU students.",
    technicalChoices: [
      "Node.js and Discord.js slash commands with Prisma ORM on PostgreSQL for per-user timetable preferences.",
      "Scheduled weekday and weekly notifications with rate-limited, buffered message delivery.",
      "Axios-based timetable fetching with caching, plus room-schedule and empty-room lookups.",
    ],
    stack: ["Node.js", "Discord.js", "Prisma", "PostgreSQL", "Axios"],
    links: [
      {
        label: "Source code",
        href: "https://github.com/notedwin-dev/ApSpace-Discord-Bot",
        kind: "repo",
      },
    ],
  },
]
