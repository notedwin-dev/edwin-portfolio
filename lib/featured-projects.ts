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
      "A privacy-first personal finance tracker built around spending clarity and data sovereignty: accounts and transactions sync to the user's own Google Sheets, with savings goals, bulk statement import and permissioned AI insights.",
    role: "Solo developer — creator, product designer, and full-stack engineer for the React front end, Google OAuth backend, encryption, and offline sync flows.",
    technicalChoices: [
      "Local-first storage backed by Google Sheets, with a small Express OAuth 2.0 backend that keeps the Google client secret off the client.",
      "Client-side AES-GCM encryption with Web Crypto, a password-derived vault key and WebAuthn passkeys for unlocking.",
      "Google Gemini integration for streaming insights, PDF/image bank statement parsing and context-aware suggestions.",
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
    title: "AIMIS — AI Mock Interview Simulator",
    category: "independent",
    status: { label: "Live demo · Public repository", kind: "live" },
    purpose:
      "A voice-based mock interview platform where candidates practise against an AI interviewer and receive criteria-based feedback reports, while recruiters can discover candidates who opt in to public profiles.",
    role: "Solo developer — final-year project; designed and built the full-stack app, database schema, provider integrations, and LiveKit voice agent worker.",
    technicalChoices: [
      "Bring-your-own-key setup: candidates configure speech recognition, interviewer LLM, text-to-speech and feedback scoring independently, with keys encrypted at rest (AES-256-GCM).",
      "Real-time voice interviews using LiveKit WebRTC rooms and an AI agent worker, with live transcripts, adaptive follow-up questions and a typed-answer fallback.",
      "Structured evaluation across five weighted criteria and three evaluation styles, with weighted scores computed server-side on Next.js App Router, PostgreSQL with Prisma and Auth.js sessions.",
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
    role: "Independent project — built the end-to-end application, including MongoDB data models, server actions, Clerk authentication and the responsive interface.",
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
 * Substantial professional and legacy work. Kept separate from independent
 * projects and linked to dedicated case-study pages.
 */
export const caseStudyProjects: PortfolioProject[] = [
  {
    id: "sudu-ai",
    title: "SuDu.AI",
    category: "case-study",
    status: { label: "Professional work · Private source", kind: "professional" },
    purpose:
      "An AI-powered ERP product for business process insights, task automation and demand prediction, integrated with SQL Accounting software.",
    role: "Full Stack Developer (contract) at A Serious Company — led v2 development, reviewed code, mentored interns and built backend and frontend features.",
    technicalChoices: [
      "Vue.js and Express.js with TypeScript, Prisma ORM and PostgreSQL.",
      "Role-based access control, Redis caching and reusable Vue.js components with custom Express.js middleware.",
      "CI/CD pipelines and query optimisation as part of day-to-day delivery.",
    ],
    stack: [
      "Vue.js",
      "TypeScript",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "Redis",
      "Tailwind CSS",
    ],
    links: [
      {
        label: "Read the SuDu.AI case study",
        href: "/projects/sudu-ai",
        kind: "case-study",
      },
      { label: "Company site", href: "https://www.sudu.ai", kind: "site" },
    ],
  },
  {
    id: "miss-valentina",
    title: "Miss Valentina Discord Bot",
    category: "case-study",
    status: { label: "Archived / offline · Private source", kind: "archived" },
    purpose:
      "A verified Discord bot for specialised community servers, with moderation tooling, third-party API integrations and AI-powered conversations.",
    role: "Sole developer — built and maintained the bot, its command system and third-party integrations. The bot is no longer maintained and is not available to invite.",
    technicalChoices: [
      "Node.js and Discord.js bot with a modular command system and AI-powered conversation features using the Gemini API.",
      "Third-party API integrations and community-server moderation tooling.",
      "GitBook documentation covering setup and commands.",
    ],
    stack: ["Node.js", "Discord.js", "Gemini API", "JavaScript"],
    links: [
      {
        label: "Read the Miss Valentina case study",
        href: "/projects/miss-valentina",
        kind: "case-study",
      },
      {
        label: "Legacy docs",
        href: "https://miss-valentina.gitbook.io/miss-valentina",
        kind: "docs",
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
    role: "Independent community project — designed and built the bot, database model and notification scheduling for APU students.",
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
