import { SITE_URL, getProfile } from "@/lib/site";

export const GITHUB_PROFILE_URL = getProfile("github").url;

export type ResourceLinkKind = "external" | "internal" | "download" | "email";

export interface ResourceLink {
  label: string;
  href: string;
  kind: ResourceLinkKind;
  description?: string;
}

export interface Metric {
  value: string;
  label: string;
  attribution: string;
}

export interface TimelineEntry {
  role: string;
  dates: string;
  location?: string;
  points: string[];
}

export interface ContentItem {
  title: string;
  body: string;
  demo?: ContentDemo;
}

export interface ContentDemoAsset {
  /** File name of an asset in the study's `PROJECT_MEDIA` entry. */
  asset: string;
  /** Short visible label above the frame. */
  label: string;
}

export interface ContentDemo {
  id: string;
  eyebrow?: string;
  heading: string;
  summary?: string;
  galleryLink?: {
    label: string;
    href: string;
  };
  assets: ContentDemoAsset[];
}

export interface ArchitectureNode {
  title: string;
  description?: string;
  items?: string[];
}

export interface ArchitectureLayer {
  label: string;
  nodes: ArchitectureNode[];
}

export interface ArchitectureFlow {
  summary: string;
  layers: ArchitectureLayer[];
  notes: string[];
}

export interface ContentQuote {
  text: string;
  attribution?: string;
}

export const VISUAL_STEP_ICONS = [
  "key",
  "lock",
  "shield",
  "server",
  "database",
  "mic",
  "clipboard",
  "message",
  "scale",
  "user",
  "eye-off",
  "clock",
  "trash",
  "download",
  "layout",
  "list",
  "zap",
  "branch",
  "file",
  "calculator",
  "send",
  "radio",
  "usb",
  "search",
] as const;

export type VisualStepIcon = (typeof VISUAL_STEP_ICONS)[number];

export interface VisualStep {
  icon: VisualStepIcon;
  title: string;
  description: string;
}

export interface VisualFlow {
  title: string;
  summary?: string;
  steps: VisualStep[];
}

export interface ContentSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  items?: ContentItem[];
  quote?: ContentQuote;
  architectureFlow?: ArchitectureFlow;
  steps?: VisualFlow;
  note?: string;
}

export interface ContributionGroup {
  label: string;
  items: string[];
}

export const CONTRIBUTION_ICONS = [
  "layout",
  "share",
  "admin",
  "business",
  "smartphone",
  "activity",
  "server",
] as const;

export type ContributionIcon = (typeof CONTRIBUTION_ICONS)[number];

export interface ContributionStat {
  value: string;
  label: string;
  detail?: string;
}

export interface ContributionStage {
  dates: string;
  title: string;
  description: string;
}

export interface ContributionCard {
  icon: ContributionIcon;
  title: string;
  body: string;
  link?: {
    label: string;
    href: string;
  };
}

export interface ContributionVisuals {
  stats: ContributionStat[];
  stages: {
    heading: string;
    items: ContributionStage[];
  };
  cards: {
    heading: string;
    items: ContributionCard[];
  };
}

export interface ContributionSplit {
  heading: string;
  intro?: string;
  groups?: ContributionGroup[];
  visuals?: ContributionVisuals;
}

export interface CaseStudy {
  slug: string;
  name: string;
  category: string;
  title: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  role: string;
  dates: string;
  location?: string;
  statusLabel: string;
  statusDetail: string;
  statusTone: "private" | "archived" | "public";
  sourceLabel: string;
  sourceDetail: string;
  technologies: string[];
  techNote?: string;
  metrics?: Metric[];
  links: ResourceLink[];
  overview: ContentSection;
  timeline?: {
    heading: string;
    intro?: string;
    entries: TimelineEntry[];
  };
  contributions: ContributionSplit;
  sections: ContentSection[];
  status: ContentSection;
  related: string[];
  sources: string[];
  disclosure: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "zenfinance",
    name: "ZenFinance",
    category: "Independent project",
    title: "ZenFinance case study: a personal finance tracker",
    summary:
      "A personal finance tracker I built that keeps your records in your own Google Sheet. It has accounts, budgets, savings goals, statement import, optional AI that asks before changing anything, and offline sync.",
    metaTitle: "ZenFinance Case Study | Edwin Ng (NotEdwin)",
    metaDescription:
      "How I built ZenFinance, a React and Vite finance tracker that keeps your data in your own Google Sheet, with encryption, passkeys, optional AI and offline sync.",
    role: "Solo developer. I designed the product and built the app.",
    dates: "Jan 2026 to present",
    statusLabel: "Live app · Public source",
    statusDetail:
      "Live at [finance.notedwin.dev](https://finance.notedwin.dev). I still maintain the app.",
    statusTone: "public",
    sourceLabel: "Public",
    sourceDetail:
      "Public frontend (MIT) and OAuth backend repositories on GitHub.",
    technologies: [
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
    ],
    techNote:
      "The app is a React 19 and Vite PWA styled with Tailwind CSS v4, with Chart.js for charts and React Router for navigation.",
    links: [
      {
        label: "Live app",
        href: "https://finance.notedwin.dev",
        kind: "external",
        description:
          "The live app at finance.notedwin.dev. You need your own Google account to use it.",
      },
      {
        label: "Frontend source (MIT)",
        href: "https://github.com/notedwin-dev/finance-tracker-app",
        kind: "external",
        description:
          "React 19 and Vite source, changelog, privacy and terms pages, and tests.",
      },
      {
        label: "OAuth backend source",
        href: "https://github.com/notedwin-dev/finance-tracker-app-backend",
        kind: "external",
        description:
          "Small Express OAuth 2.0 server that swaps Google login codes for tokens and refreshes them.",
      },
    ],
    overview: {
      id: "overview",
      heading: "Overview",
      paragraphs: [
        "ZenFinance is a personal finance tracker I built around one idea: your financial records should stay somewhere you own and control. It keeps transactions in your own Google Sheet and adds a web app on top for budgets, charts, encryption and optional AI.",
        "I started it in January 2026 because I wanted to see where my money went each month. I have kept working on it through 2026, mostly on sync reliability and transaction accuracy.",
      ],
      quote: {
        text: "I was spending money too quickly and did not know where it went. Not knowing my monthly spending made it hard to save or invest.",
        attribution: "Edwin Ng, creator of ZenFinance",
      },
      bullets: [
        "The problem: I was spending too fast and had no clear monthly picture of where the money went.",
        "The goal: answer “where did my money go this month?” using a spreadsheet you own, edit and can take anywhere.",
        "How it works: encryption and passkeys in the browser, optional AI that asks before changing data, and offline sync.",
        "Status: live, with public frontend (MIT) and backend repositories.",
      ],
    },
    timeline: {
      heading: "Project timeline",
      intro:
        "ZenFinance went from a first release to a more reliable app in a short time. Most of the later work in 2026 went into sync and transaction accuracy.",
      entries: [
        {
          role: "v1.0.0: first release",
          dates: "27 Jan 2026",
          points: [
            "Basic finance tracking with Google Sheets sync: accounts, transactions, categories and goals.",
            "Early Gemini chat for money questions.",
          ],
        },
        {
          role: "v1.1.0 to v1.3.0: multi-currency, charts and Gemini 2.5",
          dates: "29 to 31 Jan 2026",
          points: [
            "Added multi-currency support, AI chat synced to the cloud, per-account charts, assets, net worth tracking and CoinGecko crypto prices.",
            "Added AI help for subscriptions and moved to Gemini 2.5 Flash.",
          ],
        },
        {
          role: "v1.4.0 to v1.5.0: vault, passkeys and offline mode",
          dates: "1 to 2 Feb 2026",
          points: [
            "Added the encrypted Secure Vault for bank details, passkey unlock, dashboard charts and a shared data layer.",
            "Added passkeys across devices, Google Sheets link controls, offline mode and trusted device tracking.",
          ],
        },
        {
          role: "v2.0.0: PDF and image import, new AI SDK",
          dates: "2 Feb 2026",
          points: [
            "Moved to the @google/genai SDK and added bank statement import from PDFs and images, bulk import for older transactions, and bulk Google Sheets writes.",
            "Fixed vault decryption errors, gaps in asset encryption and a few spending-pot maths bugs.",
          ],
        },
        {
          role: "Sync and transfer fixes",
          dates: "Nov 2026",
          points: [
            "Added an offline sync queue that saves failed writes and retries them later, with checks to avoid duplicates, repair sync state and recover from expired Google tokens.",
            "Improved transfer history with account context and direction, and fixed transfer fee and balance calculations.",
          ],
        },
      ],
    },
    contributions: {
      heading: "What I built",
      intro:
        "I designed and built ZenFinance as a solo project, and I still maintain it.",
      groups: [
        {
          label: "What I built",
          items: [
            "Designed the product and built the React PWA for accounts, transactions, budgets, goals and assets.",
            "Built the Google Sheets data layer and the Express OAuth server for Google login and token refresh.",
            "Built the Secure Vault with AES-GCM encryption and WebAuthn passkeys across devices.",
            "Added optional Gemini chat, insights and statement import with approval before changes.",
            "Built offline mode and the sync queue for failed writes.",
            "Wrote Vitest tests for encryption, login, sync, transfers and AI actions.",
          ],
        },
        {
          label: "Services it uses",
          items: [
            "Google Sheets and Drive store your records, with the Google Drive Picker to link a sheet.",
            "Gemini powers optional AI features, and CoinGecko provides crypto prices.",
          ],
        },
      ],
    },
    sections: [
      {
        id: "why",
        heading: "Why I built ZenFinance",
        paragraphs: [
          "The reason was personal. I was spending money too quickly and did not know where it went. Not knowing my monthly spending made it hard to judge what I could save or invest.",
          "Most finance apps give you charts in exchange for keeping your transaction history on their servers. I wanted to see what a tracker looks like when the spreadsheet stays yours: you can open it, edit it, export it or unlink it at any time.",
          "That is why the Google Sheet is the main database. The app sits on top of your records, and there is no central server storing them.",
        ],
        bullets: [
          "Clear monthly view: see spending and balances in a way that is easy to act on.",
          "You own the records: keep them in your own spreadsheet, edit them, export them or unlink them whenever you want.",
          "AI asks first: AI can analyse and suggest actions, but it needs your approval before changing data.",
          "Works offline: keep entering transactions without a connection, save failed writes and sync them later without losing entries.",
        ],
      },
      {
        id: "architecture",
        heading: "How it works",
        paragraphs: [
          "ZenFinance runs mostly in your browser. The React 19 and Vite PWA handles the interface, local storage, encryption and the sync queue. Your Google Sheets and Drive hold the records. A small Express server only completes Google OAuth 2.0 login, so the Google client secret never goes to the browser.",
          "The Express server handles login tokens and never touches financial records. Gemini is optional: it can answer questions, read statements and suggest actions, and any action that changes data waits for your approval.",
        ],
        architectureFlow: {
          summary:
            "The React PWA runs in your browser and handles the interface, local encrypted data and offline sync. Google Sheets and Drive store your records. A small Express server only handles Google login. Gemini powers optional AI features that need approval before changing data.",
          layers: [
            {
              label: "Browser app",
              nodes: [
                {
                  title: "React 19 and Vite PWA",
                  description:
                    "Installable app with dashboards, accounts, transactions, budgets, goals, subscriptions, assets, charts and AI chat.",
                  items: [
                    "React Router 7",
                    "Chart.js charts",
                    "Tailwind CSS v4",
                  ],
                },
              ],
            },
            {
              label: "Local data and security",
              nodes: [
                {
                  title: "Local storage and offline sync queue",
                  description:
                    "Data is cached locally so the app works offline. Failed cloud writes are saved and retried when the connection returns.",
                },
                {
                  title: "Encrypted vault and passkeys",
                  description:
                    "Sensitive details are encrypted in your browser with Web Crypto and a key derived from your password. WebAuthn passkeys unlock the vault across devices.",
                },
              ],
            },
            {
              label: "Your data and login",
              nodes: [
                {
                  title: "Express OAuth 2.0 server",
                  description:
                    "Swaps Google login codes for tokens, refreshes access and keeps the Google client secret on the server. It does not store financial data.",
                  items: ["/auth/google", "/auth/refresh"],
                },
                {
                  title: "Google Sheets and Drive",
                  description:
                    "Your own spreadsheet is the source of truth. You can connect or unlink a sheet at any time.",
                },
              ],
            },
            {
              label: "Optional AI",
              nodes: [
                {
                  title: "Gemini 2.5 Flash via @google/genai",
                  description:
                    "Streaming chat and insights, reading PDF and image statements, and suggesting actions. Actions that change data need your approval.",
                },
              ],
            },
          ],
          notes: [
            "Records stay in your own Google Sheets and Drive. There is no central app database holding them.",
            "The OAuth server only handles Google login and token refresh. The Google client secret stays on the server.",
            "AI features are optional. Relevant context goes to Gemini only when you use them, and actions that change data need approval.",
          ],
        },
        items: [
          {
            title: "Google Sheets is the database",
            body: "The app reads and writes records in your own spreadsheet. Chat history can also sync to Sheets, and bulk row inserts keep large imports within Google API limits.",
          },
          {
            title: "Pick and link your spreadsheet",
            body: "You choose or link your own sheet through Google's picker. You can link or unlink it from Profile settings whenever you want.",
          },
          {
            title: "A small backend with one job",
            body: "The Express server handles Google login, token refresh and a small auth proxy. It exists to keep the OAuth client secret safe, not to store your financial data.",
          },
        ],
      },
      {
        id: "security",
        heading: "Security and privacy",
        paragraphs: [
          "Privacy is built into the code. Sensitive data is encrypted in your browser before it reaches Google Sheets, passkeys protect your vault, and tests cover the security paths.",
        ],
        steps: {
          title: "How the Secure Vault protects your data",
          summary:
            "Sensitive details are encrypted in your browser before they sync out, then unlocked with your password and passkeys.",
          steps: [
            {
              icon: "lock",
              title: "Encrypt in your browser",
              description:
                "The Secure Vault encrypts bank details with AES-GCM through Web Crypto before anything syncs out.",
            },
            {
              icon: "database",
              title: "Sync ciphertext to your Google Sheet",
              description:
                "Encrypted vault data goes to your own Google Sheets and Drive, so plaintext does not reach the spreadsheet.",
            },
            {
              icon: "key",
              title: "Unlock with password and passkey",
              description:
                "Password-based keys and WebAuthn passkeys unlock the vault across your devices.",
            },
            {
              icon: "shield",
              title: "Keep plaintext out of storage",
              description:
                "Checks keep decrypted details out of storage and logs, and vault passwords are encrypted with a key on your device.",
            },
          ],
        },
        items: [
          {
            title: "Encrypted vault in your browser",
            body: "The Secure Vault encrypts bank details with AES-GCM through Web Crypto. Password-based keys and fixes to vault migration prevent decryption problems when you change passwords or devices. Later fixes closed gaps where some assets were not encrypted because of how Sheets returned true and false values.",
          },
          {
            title: "Passkeys and local key protection",
            body: "WebAuthn passkeys unlock sensitive data, and you can add passkeys on more than one device. Vault passwords are encrypted with a key on your device before they are stored in session storage.",
          },
          {
            title: "Security checks and tests",
            body: "The codebase rules say sensitive account details must be encrypted before they sync out, that the app must not rely on an isEncrypted flag alone, and that decrypted details must never be logged. Vitest tests cover encryption, vault recovery, login refresh and sync failures.",
          },
          {
            title: "Privacy policy that matches the app",
            body: "The Privacy Policy explains that financial data is not stored on a central server, that OAuth access is limited to the ZenFinance spreadsheet and your profile, and that you delete data through your own Drive. It also says plainly that security depends on your device and Google account.",
          },
        ],
      },
      {
        id: "ai",
        heading: "Optional AI that asks first",
        paragraphs: [
          "AI is more useful when it can see context, but it should not change your records without asking. ZenFinance treats Gemini as an assistant: it can analyse data and suggest actions, and you decide what gets applied.",
        ],
        items: [
          {
            title: "Gemini 2.5 Flash via @google/genai",
            body: "The v2.0.0 update moved to the @google/genai SDK for streaming insights, full-screen chat and longer reports with formatted Markdown.",
          },
          {
            title: "Actions need your approval",
            body: "AI tools that create or change financial data must be approved by you first. The model can suggest an action with context, but it cannot silently write to your records.",
          },
          {
            title: "Read bank statements from PDFs and images",
            body: "You can upload PDF or image bank statements and Gemini reads the transactions from them. Bulk import lets you add years of past transactions without breaking current balances or opening-balance calculations.",
          },
          {
            title: "You choose when AI sees data",
            body: "AI features are optional, and relevant context goes to Gemini only when you use them. Your records stay in Google Sheets, and chat sessions can optionally sync to Sheets so you keep a copy.",
          },
        ],
      },
      {
        id: "reliability",
        heading: "Offline use and sync",
        paragraphs: [
          "Because there is no central database, the browser has to store data carefully. ZenFinance keeps data locally, installs as a PWA, and saves failed cloud writes so they can be retried later.",
        ],
        items: [
          {
            title: "Offline mode and installable app",
            body: "The app keeps data on your device and shows when you are offline, so you can keep checking and entering transactions without a connection. vite-plugin-pwa provides the installable app shell.",
          },
          {
            title: "Save now, sync later",
            body: "The November 2026 update added an offline sync queue. Failed cloud writes are stored locally and retried when the connection returns. The queue checks for duplicates, repairs sync state, keeps writes tied to the right spreadsheet and recovers from expired Google tokens.",
          },
          {
            title: "Transfers and balances stay accurate",
            body: "Transaction changes keep linked accounts and pots in step. Recent fixes separate independent transfers from account transfers, keep fees and both ends of a transfer correct in balance charts, and handle older date formats and currency precision safely.",
          },
          {
            title: "Tests on the risky parts",
            body: "Vitest tests focus on the logic most likely to break: AES-GCM encryption and vault decryption, the sync queue and recovery, login token refresh, transfer history maths and AI actions.",
          },
        ],
      },
      {
        id: "tradeoffs",
        heading: "Trade-offs",
        paragraphs: [
          "Keeping data in your own Google Sheet comes with trade-offs that shape how the app works.",
        ],
        items: [
          {
            title: "You need a Google account and Sheets",
            body: "You need a Google account, and the app shares Google Sheets API quotas and rate limits. Bulk inserts and batching reduce the pressure, but a spreadsheet is not a relational database: there are no server-enforced constraints or database transactions.",
          },
          {
            title: "Security depends on your device and Google account",
            body: "Encrypting in the browser limits what a server or spreadsheet leak could expose, but your device and Google account are still part of the security boundary. Losing access to either can affect recovery. The Privacy Policy says this plainly.",
          },
          {
            title: "Offline sync is more work in the browser",
            body: "Without a central database, the browser has to handle sync itself. Every change made offline has to follow the queue order, stay tied to the right spreadsheet, avoid duplicates and repair state when a newer write wins.",
          },
          {
            title: "AI needs some data sharing",
            body: "Gemini features only work if selected context is sent to Google's AI service. Approval prompts add a step on purpose, and AI insights or extracted transactions still need your review. ZenFinance helps you track money and does not give financial advice.",
          },
        ],
      },
      {
        id: "lessons",
        heading: "What I learned",
        bullets: [
          "Putting the spreadsheet at the centre of the design made the privacy promise real. Encryption happens in the browser, and the backend never holds financial records.",
          "Letting AI suggest actions while requiring approval was a simple way to keep the assistant useful without giving it control of the data.",
          "Offline sync took more work than the first release. Saving failed writes, retrying them in order and repairing sync state mattered as much as the charts.",
          "The first version shipped quickly, but the later sync and transfer fixes took longer. Most of the hard problems showed up after launch.",
        ],
      },
    ],
    status: {
      id: "status",
      heading: "Current status",
      paragraphs: [
        "ZenFinance is live at [finance.notedwin.dev](https://finance.notedwin.dev) and I still maintain it.",
        "Frontend source (MIT): [notedwin-dev/finance-tracker-app](https://github.com/notedwin-dev/finance-tracker-app). OAuth backend: [notedwin-dev/finance-tracker-app-backend](https://github.com/notedwin-dev/finance-tracker-app-backend).",
        "Data you create in the app stays in your browser and in your own Google Sheets and Drive.",
      ],
    },
    related: ["sudu-ai", "miss-valentina", "aimis", "apspace"],
    sources: [
      "Public frontend repository: [notedwin-dev/finance-tracker-app](https://github.com/notedwin-dev/finance-tracker-app) (README, landing page, privacy policy, terms, changelog, source and tests)",
      "Public backend repository: [notedwin-dev/finance-tracker-app-backend](https://github.com/notedwin-dev/finance-tracker-app-backend) (README and Express OAuth source)",
      "The live app at [finance.notedwin.dev](https://finance.notedwin.dev), checked for availability and metadata",
      "My own account of why I built it and how I designed it (December 2026)",
    ],
    disclosure:
      "I wrote this from my own notes and the public repositories, changelog and privacy policy as of December 2026.",
  },
  {
    slug: "aimis",
    name: "AIMIS",
    category: "Independent final-year project",
    title: "AIMIS case study: AI mock interview practice",
    summary:
      "My final-year project: a web app where you practise job interviews with an AI interviewer by voice or text, get a feedback report scored across five criteria, and choose whether recruiters can see your profile.",
    metaTitle: "AIMIS Case Study | Edwin Ng (NotEdwin)",
    metaDescription:
      "My final-year project AIMIS lets you practise mock interviews by voice or text, get scored feedback, and bring your own AI keys. Built with Next.js, Prisma and LiveKit.",
    role: "Solo developer for my final-year project. I designed and built the app, database, AI provider setup and LiveKit voice worker.",
    dates: "Oct 2026 to Dec 2026",
    statusLabel: "Live demo · Public source",
    statusDetail:
      "Live at [aimis.notedwin.dev](https://aimis.notedwin.dev) (sign-in required). The [repository](https://github.com/notedwin-dev/ai-mock-interview) is public and has no license file.",
    statusTone: "public",
    sourceLabel: "Public",
    sourceDetail:
      "GitHub: [notedwin-dev/ai-mock-interview](https://github.com/notedwin-dev/ai-mock-interview).",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "PostgreSQL 17",
      "Prisma 7",
      "Auth.js v5",
      "Argon2id",
      "Zod 4",
      "Vercel AI SDK",
      "LiveKit",
      "LiveKit Agents",
      "WebRTC",
      "AES-256-GCM",
      "Vitest",
      "Docker Compose",
      "Vercel",
    ],
    techNote:
      "The app uses Next.js 16 with React 19, PostgreSQL 17 through Prisma 7, and a separate LiveKit Agents worker deployed to LiveKit Cloud.",
    links: [
      {
        label: "Live demo",
        href: "https://aimis.notedwin.dev",
        kind: "external",
        description:
          "The live app at aimis.notedwin.dev. Sign in or create an account to try a mock interview.",
      },
      {
        label: "Public source on GitHub",
        href: "https://github.com/notedwin-dev/ai-mock-interview",
        kind: "external",
        description:
          "Next.js app, database schema and migrations, LiveKit agent worker, tests and deployment notes.",
      },
    ],
    overview: {
      id: "overview",
      heading: "Overview",
      paragraphs: [
        "AIMIS is my final-year project (APU3F2605SE). It is a web app where you practise job interviews with an AI interviewer by voice or text, then get a feedback report on your answers.",
        "Practising alone gives you no transcript, no scoring and no interviewer who follows up on what you said. AIMIS gives you a meeting-style room with microphone and speaker checks, spoken questions, live transcripts, follow-up questions, and the option to type an answer. After the interview you get a report with strengths, areas to improve and a suggested answer for each question.",
        "You can bring your own AI keys. You choose the speech recognition, interviewer model, text-to-speech and scoring providers separately, or pick a ready-made realtime setup. Keys are encrypted before they are saved, only shown as blank fields in the UI, and used only on the server. If a provider fails, the app tells you instead of switching silently.",
        "Profiles are private by default. Recruiters can only find you if you choose to publish your profile, and your résumé is visible only while you allow sharing.",
      ],
      bullets: [
        "What it does: mock interviews by voice or text with an AI interviewer, follow-up questions, live transcripts, interview history and a typed-answer option.",
        "Feedback: an overall score, strengths, areas to improve, and feedback for each answer with a suggested answer. Answers are scored 0 to 5 across five criteria and weighted in three styles.",
        "Privacy: private profiles by default, optional recruiter visibility, résumé sharing you can turn off, data export, and account deletion with a seven-day grace period.",
        "Status: live demo at [aimis.notedwin.dev](https://aimis.notedwin.dev) (account required) with [public source on GitHub](https://github.com/notedwin-dev/ai-mock-interview) and no license file.",
      ],
    },
    timeline: {
      heading: "Build timeline",
      intro:
        "The first commit is dated 12 October 2026, the project setup and first database migration landed on 13 November 2026, and feature work continued through 16 December 2026.",
      entries: [
        {
          role: "Project setup, database, login and key storage",
          dates: "12 Oct to 14 Nov 2026",
          points: [
            "Started from a Create Next App commit on 12 October 2026, then set up Next.js 16, Prisma 7, Docker, coding conventions, a Vitest and CI check, and the first migration on 13 November 2026.",
            "Added Auth.js v5 login with Argon2id, encrypted storage for user AI keys with AES-256-GCM, a check that blocks unsafe provider URLs, and a list of provider presets.",
          ],
        },
        {
          role: "Typed interviews, profiles and provider settings",
          dates: "15 Nov 2026",
          points: [
            "Built the typed interview flow: session lifecycle, typed answers and saved transcripts.",
            "Added private-by-default candidate profiles with résumé upload and revocable consent, plus provider settings, connection checks and model and voice discovery.",
          ],
        },
        {
          role: "Voice rooms, scoring and fixes",
          dates: "Late Nov to Dec 2026",
          points: [
            "Added LiveKit WebRTC rooms and the LiveKit Agents worker, live transcript handling, scheduled invitations and planned questions.",
            "Built the scoring service and feedback report for five weighted criteria and three styles, then fixed broken JSON handling and 0/5 scoring edge cases in December 2026.",
            "Improved answer capture, reconnects, transcript ordering, provider error messages, candidate-review recordings with 24-hour retention, and account export and seven-day deletion.",
          ],
        },
      ],
    },
    contributions: {
      heading: "What I built",
      groups: [
        {
          label: "Product and experience",
          items: [
            "I built the Next.js 16 app: candidate dashboard and interview planner, meeting-style interview room, feedback reports, profile and résumé pages, and recruiter search.",
            "I designed the PostgreSQL database in Prisma 7: 15 tables and 17 migrations for accounts, candidate profiles, résumés, provider settings, interview sessions, generation, planned questions, conversation messages, question groups, evaluations, criterion scores and recordings.",
            "I built the LiveKit voice stack: WebRTC room tokens and lifecycle, an AI interviewer worker deployed to LiveKit Cloud, live transcripts, follow-up questions and a typed-answer option.",
          ],
        },
        {
          label: "Interview and AI",
          items: [
            "I built the AI provider layer: eight presets and a custom OpenAI-compatible endpoint for speech recognition, the interviewer model, text-to-speech and scoring, with encrypted keys, key versions, write-only key fields and server-side URL checks.",
            "I built the scoring pipeline: five criteria scored 0 to 5, three weighting styles, scores calculated on the server, one evaluation per interview with limited retries and a manual retry, JSON repair, and feedback with a suggested answer for each question.",
            "Candidates choose their own providers for each part of the AI pipeline. Exact model IDs are kept, and provider errors explain what went wrong instead of quietly switching models.",
          ],
        },
        {
          label: "Security and privacy",
          items: [
            "I added privacy and account controls: private-by-default profiles, optional recruiter visibility, revocable résumé consent, data export, seven-day account deletion, and consent-based candidate-review recordings kept for 24 hours.",
            "AI feedback is practice guidance, not a hiring decision. There is no admin portal yet, and camera or recorded media is never sent to AI as input.",
            "I built AIMIS independently as my final-year project (APU3F2605SE), and the public repository is under my notedwin-dev account. It has no license file, and the demo requires an account.",
          ],
        },
        {
          label: "Quality and operations",
          items: [
            "I wrote 147 Vitest test files and set up a GitHub Actions CI check covering login, provider encryption and settings, the URL guard, interview lifecycle, scoring and schema validation.",
            "Third-party services include Vercel for app hosting, LiveKit Cloud for the agent worker, PostgreSQL, optional Upstash Redis caching, and local disk or S3-compatible storage for résumés.",
          ],
        },
      ],
    },
    sections: [
      {
        id: "architecture",
        heading: "How it works",
        paragraphs: [
          "AIMIS has two parts. The Next.js 16 web app handles the pages, database and API routes. A separate LiveKit Agents worker runs the spoken interview inside LiveKit WebRTC rooms. Keeping them separate let me deploy the web app on Vercel and the worker on LiveKit Cloud, and kept the realtime worker from duplicating product logic.",
          "Pages use the App Router, and protected API routes under /api/v1 handle interviews, invitations, answers, transcripts, provider settings, profile and résumé consent, account export and deletion, and LiveKit webhooks. Next.js 16 uses proxy.ts instead of middleware.ts for redirects only, so permission checks stay in the route handlers.",
        ],
        architectureFlow: {
          summary:
            "A Next.js 16 app on Vercel serves the candidate and recruiter pages and API routes. Auth.js sessions and PostgreSQL through Prisma hold app data. A separate LiveKit Agents worker runs AI interview roles inside LiveKit WebRTC rooms. Provider adapters call the candidate's own encrypted speech recognition, model, text-to-speech and scoring endpoints.",
          layers: [
            {
              label: "Client and UI",
              nodes: [
                {
                  title: "Next.js 16 App Router and React 19",
                  description:
                    "Candidate dashboard, interview planner, meeting-style interview room, feedback reports, recruiter search and provider settings, styled with Tailwind CSS 4.",
                  items: [
                    "Waiting room with microphone and speaker checks",
                    "Live transcript and typed-answer option",
                    "Write-only provider key fields",
                  ],
                },
              ],
            },
            {
              label: "App and API",
              nodes: [
                {
                  title: "Route handlers under /api/v1",
                  description:
                    "Protected endpoints for interviews, invitations, answers, transcripts, scoring, profiles, résumés, provider settings, account export and deletion, plus LiveKit webhooks.",
                },
                {
                  title: "Scoring service",
                  description:
                    "Scores each question and its follow-ups once per interview across five criteria, calculates weighted totals on the server, and offers retry controls.",
                },
              ],
            },
            {
              label: "Voice and AI",
              nodes: [
                {
                  title: "LiveKit WebRTC rooms",
                  description:
                    "Meeting-style voice rooms with server-issued tokens, room lifecycle webhooks and a separate LiveKit Agents worker on LiveKit Cloud.",
                },
                {
                  title: "Agent worker and provider adapters",
                  description:
                    "One worker handles interview planning and the interviewer role. Custom mode uses the candidate's chosen speech recognition, model and text-to-speech providers. Realtime mode uses a ready-made Gemini Live, OpenAI or ElevenLabs setup.",
                },
              ],
            },
            {
              label: "Data, login and security",
              nodes: [
                {
                  title: "PostgreSQL 17 and Prisma 7",
                  description:
                    "15 tables for users, profiles, résumés, provider settings, interview sessions, generation, messages, question groups, evaluations and recordings, with 17 migrations.",
                },
                {
                  title: "Auth.js v5 and encrypted keys",
                  description:
                    "Email and password login with Argon2id and JWT sessions, résumés in local or S3-compatible storage, optional Upstash Redis cache, and provider keys encrypted with versioned AES-256-GCM envelopes.",
                },
              ],
            },
          ],
          notes: [
            "The Next.js app and the LiveKit worker deploy separately: Vercel hosts the app and LiveKit Cloud runs the worker. Docker Compose is included for self-hosting.",
            "Provider API keys are encrypted at rest, never sent back to the browser, and decrypted only right before a server call.",
            "Camera and recorded media are never used as AI input. Scoring is practice guidance, not a hiring decision.",
          ],
        },
        items: [
          {
            title: "Two parts, one session",
            body: "The web app creates interview sessions, issues LiveKit tokens and saves transcripts and answers. The worker follows the same interview plan and calls back to the app so session state stays in sync. The same flow also works with typed answers when voice is not practical.",
          },
          {
            title: "Database, storage and migrations",
            body: "PostgreSQL 17 is accessed through Prisma 7 and @prisma/adapter-pg. The schema has 15 tables and 17 migrations. Résumés live on a local disk or in an S3-compatible bucket, and Upstash Redis provides an optional shared cache for provider and ownership lookups.",
          },
          {
            title: "Next.js 16 and Prisma 7 details",
            body: "Next.js 16 uses proxy.ts instead of middleware.ts for redirects only, so permission checks stay in route handlers. Prisma 7 reads its config from prisma7.config.ts and uses a driver adapter. Standalone output is enabled only for the Docker build.",
          },
        ],
      },
      {
        id: "providers",
        heading: "Bring your own AI keys",
        paragraphs: [
          "AIMIS does not lock you to one AI vendor. You choose the speech recognition, the interviewer model, text-to-speech, the scoring model and an optional realtime setup separately. That lets people use providers that fit their budget, region and model preference, and means the project does not pay for every practice session.",
          "There are eight presets: Google, OpenAI, Anthropic, DeepSeek, Z.ai GLM, Qwen, Fish Audio and ElevenLabs. You can also add a custom OpenAI-compatible endpoint with settings for each capability. Each preset lists which jobs it can do. For example, OpenAI supports Speech API and Realtime, Fish Audio supports native text-to-speech and speech recognition, and DeepSeek, Z.ai GLM and Qwen can handle the interviewer model and scoring.",
        ],
        steps: {
          title: "How a saved provider key is handled",
          summary:
            "Keys are encrypted before they reach the database and decrypted only for a server call to the provider.",
          steps: [
            {
              icon: "key",
              title: "Enter a provider key",
              description:
                "Key fields in the settings UI are write-only, so saved keys are never sent back to the browser.",
            },
            {
              icon: "lock",
              title: "Encrypt before saving",
              description:
                "AES-256-GCM uses a fresh 12-byte IV and 16-byte auth tag, stored as a versioned envelope next to its key version.",
            },
            {
              icon: "shield",
              title: "Keep the master key separate",
              description:
                "The master key lives outside the database. Key rotation can keep older keys, and decryption stops safely if a version is missing or the auth tag fails.",
            },
            {
              icon: "server",
              title: "Decrypt only for a server call",
              description:
                "The server decrypts the key right before a request to the provider, does not cache it, and never writes it to logs.",
            },
          ],
        },
        items: [
          {
            title: "Encrypted key storage with versions",
            body: "Saved keys are encrypted with AES-256-GCM using a fresh 12-byte IV and 16-byte auth tag each time. They are stored in a versioned envelope (v<version>:<iv>:<tag>:<ciphertext>) next to the key version in the database. The master key lives outside the database, and key rotation can keep older keys so old rows still decrypt. Decryption stops safely if a key version is missing or the auth tag fails.",
          },
          {
            title: "Keys stay on the server",
            body: "Provider keys are write-only in the settings UI and are never sent to the browser or written to logs. Keys are decrypted only right before a server call to the provider and are not cached. Exact model IDs are saved and kept.",
          },
          {
            title: "Provider checks and model discovery",
            body: "The provider layer checks connections and looks up available models and voices, so the UI can suggest valid choices while keeping the exact model ID. The checks handle different API formats, including native Fish Audio speech recognition and text-to-speech and Google Gemini text-to-speech.",
          },
          {
            title: "Safe custom URLs and clear errors",
            body: "Custom endpoints are checked on the server. URLs must be absolute, use an allowed protocol, contain no credentials, and avoid localhost, private, loopback, link-local, metadata and internal hostnames or addresses. When a provider fails, the app says what failed and what to do instead of quietly switching to another provider or model.",
          },
          {
            title: "Realtime and custom modes",
            body: "You can use a ready-made realtime agent (Gemini Live by default, with OpenAI and ElevenLabs also supported by the worker) or combine your own speech recognition, model and text-to-speech providers. The worker handles both paths in one LiveKit agent deployment using role-based dispatch metadata.",
          },
        ],
      },
      {
        id: "evaluation",
        heading: "Voice interviews and scoring",
        paragraphs: [
          "The interview is built around a meeting-style room rather than a chat box. You choose a target role, job description, interview type and evaluation style, check your microphone and speakers in a waiting room, and then answer spoken questions. The interviewer asks follow-up questions based on your answer, a live transcript runs alongside, and you can type an answer when voice is not practical.",
          "When the interview ends, each question and its follow-ups are scored together once per interview. The report shows an overall score, strengths, areas to improve, and feedback for each answer with a suggested answer.",
        ],
        steps: {
          title: "From interview answer to feedback report",
          summary:
            "Each question and its follow-ups are scored once, then the report brings the scores and feedback together.",
          steps: [
            {
              icon: "mic",
              title: "Answer in the room",
              description:
                "Speak in a LiveKit WebRTC room or type an answer, with live transcripts and follow-up questions.",
            },
            {
              icon: "clipboard",
              title: "Score each question group",
              description:
                "Each question and its follow-ups are scored together once per interview across five criteria from 0 to 5.",
            },
            {
              icon: "calculator",
              title: "Weight and total in code",
              description:
                "Supportive, Balanced and Rigorous styles change the weights. Server code calculates the question and overall totals.",
            },
            {
              icon: "message",
              title: "Read the feedback report",
              description:
                "The report shows an overall score, strengths, areas to improve, and feedback for each answer with a suggested answer.",
            },
          ],
        },
        items: [
          {
            title: "Five criteria, three weighting styles",
            body: "Each answer is scored 0 to 5 on relevance; accuracy and correctness; depth and evidence; structure and reasoning; and communication and reflection. Supportive, Balanced and Rigorous styles change the weights: Supportive puts 25% each on relevance and communication, Balanced puts 25% on accuracy, and Rigorous puts 30% on accuracy and 25% on structure. Weights are stored as whole numbers so they add up exactly.",
          },
          {
            title: "Scores calculated in code",
            body: "The model gives scores for each criterion, but the weighted question and overall totals are always calculated in code. The app never trusts the model's arithmetic. The overall score averages each criterion across all scored questions before applying the style weights, so one long answer cannot dominate the result. A truly empty answer scores 0 instead of being raised to 1.",
          },
          {
            title: "Limited retries and JSON repair",
            body: "Scoring runs once per interview with a limited number of retries and a manual Retry button. Recent fixes allowed 0/5 scores so feedback always generates, and repaired malformed model JSON before validation so a formatting error does not lose the report.",
          },
          {
            title: "History and reports",
            body: "Interview history, transcripts and feedback reports stay available until you delete them. Reports keep the rubric and prompt versions along with the scoring provider and model, and each answer's criteria include evidence and reasoning.",
          },
        ],
      },
      {
        id: "privacy",
        heading: "Privacy, consent and your account",
        paragraphs: [
          "Interview practice involves transcripts, career history and sometimes résumés, so privacy is part of the data model from the start. A profile starts private, and recruiters only see the fields you choose to publish.",
        ],
        steps: {
          title: "Privacy controls and data retention",
          summary:
            "Profiles start private, sharing is a separate choice, and account data has a clear exit.",
          steps: [
            {
              icon: "eye-off",
              title: "Private profile by default",
              description:
                "Recruiters only see published fields after you choose to make your profile visible.",
            },
            {
              icon: "file",
              title: "Résumé sharing is separate consent",
              description:
                "Consent records a version and timestamp. Turning it off stops future recruiter access.",
            },
            {
              icon: "clock",
              title: "Recordings kept for 24 hours",
              description:
                "Candidate-review recordings are opt-in, capped at 15 MB, and kept for 24 hours.",
            },
            {
              icon: "download",
              title: "Export or delete your account",
              description:
                "You can export your data or request deletion, with a seven-day grace period before permanent deletion.",
            },
          ],
        },
        items: [
          {
            title: "Private profiles and optional recruiter search",
            body: "Candidate profiles are private by default. You have to publish your profile before it appears in recruiter search, and one shared allowlist decides which fields recruiters can see.",
          },
          {
            title: "Résumé sharing you can turn off",
            body: "Résumés are stored on a local disk or in an S3-compatible bucket and shared with recruiters only while you allow it. Consent records a version and timestamp, and turning it off stops future access.",
          },
          {
            title: "Export, deletion and retention",
            body: "You can export your account data and delete your account, with a seven-day grace period before permanent deletion. A scheduled cleanup job, protected by a secret, removes expired accounts and recordings. Optional candidate-review recordings require explicit consent, are capped at 15 MB and are kept for 24 hours.",
          },
          {
            title: "No camera or recorded media as AI input",
            body: "Camera and recorded media are never sent to an AI provider. The README lists this as out of scope on purpose, and recordings are kept only for the candidate's own review.",
          },
          {
            title: "Secrets come from environment variables",
            body: "Encryption and cleanup secrets come from environment variables, with .env.example as the template.",
          },
        ],
      },
      {
        id: "decisions",
        heading: "Key choices and trade-offs",
        paragraphs: [
          "These are the choices that shaped AIMIS most, and what they cost.",
        ],
        items: [
          {
            title: "Your own AI keys instead of one hosted model",
            body: "Bringing your own keys gives you control over provider, cost and speed for each part of the pipeline, and avoids the project paying for every practice session. The trade-off is setup: you have to configure four capabilities or pick realtime mode, and every error has to explain whether the key, model, quota or endpoint is the problem.",
          },
          {
            title: "Score each question with its follow-ups",
            body: "I score a question together with its follow-ups once per interview, instead of scoring each turn on its own. That means one scoring pass at the end, but follow-ups are judged in context and the report stays consistent across the conversation.",
          },
          {
            title: "Support realtime and custom modes",
            body: "Realtime mode hands the spoken conversation to a native realtime model, which means less orchestration. Custom mode lets you mix separate speech recognition, model and text-to-speech providers. Supporting both doubles some of the conversation transport and answer capture work, but keeps the product flexible and gives you a typed fallback when voice is not available.",
          },
          {
            title: "Private by default, even with fewer profiles",
            body: "Private profiles and revocable résumé consent mean recruiter search starts with fewer visible candidates. I chose that because interview practice and career documents are sensitive, and explicit opt-in is the right default.",
          },
          {
            title: "Deferring the admin portal and camera AI",
            body: "I left an admin portal for provider, model and voice lists out of scope, and kept camera and recorded media out of AI input on purpose. That reduced the privacy surface and kept the final-year scope realistic. Server-side constants remain the source of truth for approved providers, models and voices for now.",
          },
        ],
      },
      {
        id: "verification",
        heading: "What you can check",
        paragraphs: [
          "You can check these details in the public repository and the live demo.",
        ],
        bullets: [
          "The public repository is a TypeScript codebase (Next.js 16.4.6, React 19.3.1, Prisma 7.10.1) with 15 Prisma models and 17 migrations.",
          "The repository has 147 Vitest test files covering login, provider encryption and settings, the URL guard, interview lifecycle, scoring and schema validation, and UI logic. GitHub Actions runs lint, typecheck and tests.",
          "The live demo returned HTTP 200 on the landing page and /signin in December 2026. You need an account to run an interview.",
          "The README documents the AES-256-GCM key vault, five-criterion scoring, three evaluation styles and the separate LiveKit agent worker. I confirmed the envelope format, rubric weights and 24-hour recording retention in the source.",
        ],
      },
      {
        id: "lessons",
        heading: "What I learned",
        bullets: [
          "Letting people bring their own AI providers made me separate the pipeline into clear parts. Treating speech recognition, the model, text-to-speech and scoring separately made testing and error messages much easier.",
          "A voice interview is a state machine before it is a model call. Answer ownership, transcript order, reconnects and capture retries mattered more to reliability than which model I picked.",
          "Calculating scores in code and storing rubric versions kept feedback explainable. Trusting the model's arithmetic would have hidden bugs.",
          "Privacy defaults were easier to enforce because the data model supported them. Private profiles, revocable consent and a deletion grace period all came from one projection and one consent path.",
          "Leaving an admin portal and camera AI out of scope kept the final-year project focused and easier to finish.",
        ],
      },
    ],
    status: {
      id: "status",
      heading: "Current status",
      paragraphs: [
        "AIMIS is live at [aimis.notedwin.dev](https://aimis.notedwin.dev) as my final-year project. The demo requires an account, and the public repository is at [notedwin-dev/ai-mock-interview](https://github.com/notedwin-dev/ai-mock-interview).",
        "The Next.js app runs on Vercel and the LiveKit Agents worker runs on LiveKit Cloud. The repository also includes Docker Compose and agent deployment notes for self-hosting.",
        "The repository is public with no license file.",
      ],
    },
    related: ["zenfinance", "sudu-ai", "miss-valentina", "apspace"],
    sources: [
      "Public repository: [notedwin-dev/ai-mock-interview](https://github.com/notedwin-dev/ai-mock-interview) (README, schema and migrations, source, tests, deployment notes and commit history)",
      "Public commit history (first commit 12 Oct 2026; project setup and feature work 13 Nov to 16 Dec 2026)",
      "The live app at [aimis.notedwin.dev](https://aimis.notedwin.dev), checked for landing-page and sign-in availability and metadata in December 2026",
    ],
    disclosure:
      "Details come from my public repository and the live demo's public pages as of December 2026, including the public commit history for dates.",
  },
  {
    slug: "sudu-ai",
    name: "SuDu.AI",
    category: "Company project",
    title: "SuDu.AI case study: company ERP system work",
    summary:
      "SuDu.AI is an ERP system built by the team at SuDu AI (formerly A Serious Company). It connects with SQL Accounting Software, and I worked on it as a Full Stack Developer from April 2024 to February 2025.",
    metaTitle: "SuDu.AI Case Study | Edwin Ng (NotEdwin)",
    metaDescription:
      "SuDu.AI is an ERP system built by the team at SuDu AI. I joined as a Full Stack Developer from April 2024 to February 2025, working on reusable form pages, TypeScript MVC and API speed.",
    role: "Full Stack Developer on the SuDu.AI team",
    dates: "Apr 2024 to Feb 2025",
    location: "Kuala Lumpur, Malaysia",
    statusLabel: "Company work · Source private",
    statusDetail:
      "SuDu.AI is still running and available at [www.sudu.ai](https://www.sudu.ai).",
    statusTone: "private",
    sourceLabel: "Private",
    sourceDetail:
      "A company project at SuDu AI. The source code is private.",
    technologies: [
      "Vue.js",
      "TailwindCSS",
      "Bootstrap",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "Redis",
      "Docker",
      "AWS Lightsail",
      "AWS S3",
      "Git",
    ],
    techNote: "Tools the project used.",
    metrics: [
      {
        value: "20 modules",
        label:
          "Backend modules I moved from JavaScript to TypeScript with MVC (175 files)",
        attribution: "My work",
      },
      {
        value: "90%",
        label: "Less page load time from caching and API improvements",
        attribution: "My work",
      },
      {
        value: "3s to 225ms",
        label: "Speed-up for a large API response after optimisation",
        attribution: "My work",
      },
      {
        value: "202",
        label: "Reported issues fixed with the team",
        attribution: "Fixed with developers and QA before the v1 release",
      },
      {
        value: "98",
        label: "Teammates' pull requests I reviewed and merged",
        attribution: "Between July 2024 and January 2025",
      },
    ],
    links: [
      {
        label: "Official SuDu.AI product site",
        href: "https://www.sudu.ai",
        kind: "external",
        description: "The company's official product site.",
      },
      {
        label: "Resume (PDF)",
        href: "/Edwin-Ng-Resume.pdf",
        kind: "download",
        description: "Work history and results.",
      },
    ],
    overview: {
      id: "overview",
      heading: "Overview",
      paragraphs: [
        "SuDu.AI is an ERP system built by the team at SuDu AI (formerly A Serious Company) in Kuala Lumpur. It connects with SQL Accounting Software and adds AI features for business insights, task automation and demand forecasting.",
        "I joined the team as a Full Stack Developer from April 2024 to February 2025. Across three stages, I worked on the front end, backend and team leadership as SuDu.AI moved from an early prototype to a modular v1 and then to SuDu.AI v2.",
      ],
      bullets: [
        "The company: SuDu AI (formerly A Serious Company) in Kuala Lumpur builds SuDu.AI for business and accounting teams.",
        "The product: an ERP system connected to SQL Accounting Software, with AI for business insights, task automation and demand forecasting.",
        "My part: Full Stack Developer from April 2024 to February 2025, working with the team from early prototype to modular v1 and then SuDu.AI v2.",
      ],
    },
    timeline: {
      heading: "Timeline",
      intro:
        "Three stages with the SuDu.AI team from April 2024 to February 2025.",
      entries: [
        {
          role: "Joining the team",
          dates: "Apr 2024 to Jul 2024",
          points: [
            "Started on the front end, building and deploying pages with Vue.js and Bootstrap.",
            "The team built backend services with Node.js and Express.js. I worked on two core ERP system modules.",
            "Built a reusable Vue.js form layout for create, edit and view pages across the ERP system.",
            "Ran a workshop to show the team how to use the form layout to build new form pages quickly.",
            "Worked with senior developers and business analysts to keep the system reliable and complete.",
          ],
        },
        {
          role: "Shipping v1 with the team",
          dates: "Jul 2024 to Oct 2024",
          points: [
            "Helped the team move the prototype to SuDu.AI v1, a modular ERP system ready for release.",
            "Worked with developers and a QA tester to fix 202 reported issues before the v1 release.",
            "Built a caching system and improved API calls, cutting page load time by 90% and speeding up a large API response from 3s to 225ms.",
            "Built the Progressive Web App (PWA) version with the UI/UX designer and business analyst.",
            "Led one of three teams and was recognised for technical performance and leadership potential.",
          ],
        },
        {
          role: "Leading one of three teams on v2",
          dates: "Oct 2024 to Feb 2025",
          points: [
            "Led one of three development teams building SuDu.AI v2, an AI-powered ERP system connected to SQL Accounting Software.",
            "Moved 20 backend modules (175 files) from JavaScript to TypeScript using MVC to make the code easier to maintain and improve structure and speed.",
            "Set coding standards and mentored interns and junior developers.",
            "Reviewed and merged 98 pull requests from teammates between July 2024 and January 2025 and helped integrate their work into the frontend.",
            "Worked with product and business teams to check whether features were possible, design database schemas and plan system architecture.",
          ],
        },
      ],
    },
    contributions: {
      heading: "Contributions",
      intro:
        "SuDu.AI was a company project built by product, design, QA and engineering teams. I joined as a Full Stack Developer from April 2024 to February 2025 and worked across the front end, backend and team leadership.",
      visuals: {
        stats: [
          {
            value: "202",
            label: "reported issues fixed with the team",
            detail: "With developers and QA before v1",
          },
          {
            value: "98",
            label: "teammate pull requests reviewed and merged",
            detail: "July 2024 to January 2025",
          },
          {
            value: "20",
            label: "backend modules moved to TypeScript",
            detail: "175 files using MVC",
          },
          {
            value: "90%",
            label: "less page load time",
            detail: "Caching and API work",
          },
        ],
        stages: {
          heading: "Three stages with the team",
          items: [
            {
              dates: "Apr to Jul 2024",
              title: "Front end and form layout",
              description:
                "I built Vue.js and Bootstrap pages early on, plus the reusable form layout and a workshop for the team.",
            },
            {
              dates: "Jul to Oct 2024",
              title: "v1 fixes and API speed",
              description:
                "I worked with developers and QA on 202 reported issues, improved caching and API speed, and built the PWA.",
            },
            {
              dates: "Oct 2024 to Feb 2025",
              title: "v2 team lead and TypeScript",
              description:
                "I led one of three teams on SuDu.AI v2, moved 20 backend modules to TypeScript with MVC, and mentored juniors.",
            },
          ],
        },
        cards: {
          heading: "Where I contributed",
          items: [
            {
              icon: "layout",
              title: "Reusable form layout",
              body: "I built the Vue.js layout for create, edit and view forms across the ERP system, then ran a workshop so the team could build new form pages quickly.",
              link: {
                label: "See the form demos",
                href: "#form-layout-demo",
              },
            },
            {
              icon: "share",
              title: "Shared request helper",
              body: "I built one frontend helper so admin screens called backend services the same way: a user screen could load users and an order screen could create a new order.",
            },
            {
              icon: "admin",
              title: "Admin portal screens",
              body: "I built screens for sign-in, users, roles and permissions, tenants and clients.",
            },
            {
              icon: "business",
              title: "Business screens",
              body: "I built stock movement and adjustment screens, and worked on job order, CRM lead and procurement screens with tax details, audit history and linked records.",
            },
            {
              icon: "smartphone",
              title: "Sidebar, layout and PWA",
              body: "I built the early sidebar and page layout, added install support, and built the PWA version with the UI/UX designer and business analyst.",
            },
            {
              icon: "activity",
              title: "Error monitoring",
              body: "I added error monitoring so production problems could be found and fixed faster.",
            },
            {
              icon: "server",
              title: "TypeScript MVC and API speed",
              body: "I moved 20 backend modules (175 files) from JavaScript to TypeScript with MVC, and built caching and API improvements for faster page loads.",
            },
          ],
        },
      },
    },
    sections: [
      {
        id: "architecture",
        heading: "How the system fits together",
        paragraphs: [
          "SuDu.AI is a modular ERP system connected to SQL Accounting Software. The team built the application layer with the tools and structure below, and I worked across the front end, API and data work as part of the team.",
        ],
        architectureFlow: {
          summary:
            "The SuDu.AI architecture the team built: a Vue.js PWA front end calls an Express.js API moved to a TypeScript MVC structure, backed by PostgreSQL through Prisma, with Redis caching, SQL Accounting integration and Docker deployment on AWS.",
          layers: [
            {
              label: "Client",
              nodes: [
                {
                  title: "Vue.js front end and PWA",
                  description:
                    "The project's Vue.js interface used Bootstrap early on and TailwindCSS later, plus an installable Progressive Web App version I built with the UI/UX designer and business analyst.",
                },
              ],
            },
            {
              label: "Application",
              nodes: [
                {
                  title: "Node.js and Express.js API",
                  description:
                    "The team built backend services with Node.js and Express.js. I moved 20 backend modules (175 files) from JavaScript to TypeScript using MVC.",
                  items: [
                    "Caching layer I built for page and API speed",
                    "Backend work on two core ERP system modules",
                  ],
                },
              ],
            },
            {
              label: "Data and integrations",
              nodes: [
                {
                  title: "PostgreSQL via Prisma ORM",
                  description:
                    "Relational database for the ERP system's business records. I worked with product and business teams on schema design and architecture planning.",
                },
                {
                  title: "SQL Accounting Software",
                  description:
                    "Accounting software that connects with the ERP system.",
                },
              ],
            },
            {
              label: "Infrastructure",
              nodes: [
                {
                  title: "Docker on AWS Lightsail",
                  description:
                    "The project deployed with Docker on AWS Lightsail, stored files in AWS S3 and used Git for version control.",
                },
              ],
            },
          ],
          notes: [
            "The team built the ERP system. My work covered the front end, the reusable form layout, caching and API speed, and the TypeScript MVC migration.",
          ],
        },
        items: [
          {
            title: "Vue.js front end and PWA",
            body: "The team built the Vue.js front end with Bootstrap early on and TailwindCSS later. I built early pages and the PWA version with the UI/UX designer and business analyst.",
          },
          {
            title: "Reusable Vue form layout",
            body: "I built a reusable form layout for create, edit and view pages across the ERP system. It gave every form the same page titles, status controls, content areas, optional tables and tabs, and save and cancel buttons, which fixed inconsistent spacing and styling between modules. I added short usage notes so other developers could pick it up quickly.",
            demo: {
              id: "form-layout-demo",
              eyebrow: "Form pages",
              heading: "Two forms built with the reusable layout",
              summary:
                "Local demo captures from December 2024, showing the same header, fields, tabs and actions in use.",
              galleryLink: {
                label: "Screenshots and prototype",
                href: "#gallery",
              },
              assets: [
                {
                  asset: "gallery-form-page-2024.webp",
                  label: "New Job Order form",
                },
                {
                  asset: "gallery-form-layout-create-2024.webp",
                  label: "Add User create form",
                },
              ],
            },
          },
          {
            title: "Express.js API and TypeScript MVC",
            body: "The team built the backend services with Node.js and Express.js and the core ERP system modules. My backend contribution was moving 20 backend modules (175 files) from JavaScript to TypeScript using MVC, along with caching and API improvements that cut page load time by 90% and sped up a large API response from 3s to 225ms.",
          },
          {
            title: "Data and infrastructure",
            body: "The project used Prisma ORM, PostgreSQL, Redis, Docker, AWS Lightsail, AWS S3 and Git.",
          },
          {
            title: "SQL Accounting Software connection",
            body: "SuDu.AI connects with SQL Accounting Software.",
          },
        ],
      },
      {
        id: "fixes",
        heading: "Everyday fixes",
        paragraphs: [
          "The team fixed 202 reported issues across the ERP system before v1. I worked with other developers and QA on everyday fixes that made tasks more reliable and reduced mistakes.",
        ],
        bullets: [
          "Customer and supplier forms: fixed forms that did not save, added checks for contact details, and fixed lists showing missing or old records, date errors and export errors.",
          "Orders and deliveries: fixed pricing, tax and quantity errors, blocked invalid edits and made sure required details were entered.",
          "Stock and settings: fixed stock counts when items went out, corrected default tax and unit settings, and fixed new records not showing until the page was refreshed.",
          "Daily use: fixed broken buttons, navigation and forms, and restored mobile receiving access after a login failure.",
        ],
      },
      {
        id: "decisions",
        heading: "Key changes and challenges",
        steps: {
          title: "One form layout across ERP system modules",
          summary:
            "The reusable Vue form page layout gave create, edit and view pages the same structure.",
          steps: [
            {
              icon: "file",
              title: "Title and status controls",
              description:
                "Every form page starts with the same header and status controls.",
            },
            {
              icon: "layout",
              title: "Content area",
              description:
                "Fields share the same spacing and layout across modules.",
            },
            {
              icon: "list",
              title: "Tables and tabs",
              description:
                "Optional tables and tabs appear in the same place when a page needs them.",
            },
            {
              icon: "clipboard",
              title: "Save and cancel actions",
              description:
                "Action buttons close every form the same way.",
            },
          ],
        },
        items: [
          {
            title: "Moving the JavaScript backend to TypeScript with MVC",
            body: "During v2, I moved 20 backend modules (175 files) from JavaScript to TypeScript using MVC. That made the code easier to maintain and gave the teams a clearer base for team coding standards.",
          },
          {
            title: "Helping turn the prototype into a v1 ready for release",
            body: "I helped the team move the prototype to a modular ERP system ready for release. Working with other developers and a QA tester to fix 202 reported issues was a big part of getting the product ready for v1.",
          },
          {
            title: "Making form pages consistent with a reusable layout",
            body: "Form pages across ERP system modules had different spacing and styling. I built a reusable Vue form layout so create, edit and view forms had the same structure: titles, status controls, tables and tabs, content areas and action buttons. I also ran a workshop so the team could build new form pages quickly with standard styling.",
          },
          {
            title: "Caching and API speed",
            body: "I built a caching system and improved API calls, cutting page load time by 90% and speeding up a large API response from 3s to 225ms.",
          },
          {
            title: "Leading one of three teams on SuDu.AI v2",
            body: "As one of three team leads, I set coding standards and mentored interns and junior developers, while working with product and business teams on feasibility, schemas and architecture.",
          },
        ],
      },
      {
        id: "outcomes",
        heading: "Results and evidence",
        paragraphs: [
          "The team's work produced these results.",
        ],
        bullets: [
          "The team moved SuDu.AI v1 from prototype to a modular ERP system ready for release, fixing 202 reported issues before launch.",
          "I cut page load time by 90% and sped up a large API response from 3s to 225ms through caching and API improvements.",
          "I moved 20 backend modules (175 files) from JavaScript to TypeScript using MVC.",
          "I built the PWA version with the team, and the coding standards and mentoring I led supported a 20% increase in team productivity.",
          "I built a frontend request helper so admin screens could call backend services the same way.",
          "I built admin portal screens for sign-in, users, roles and permissions, tenants and clients.",
          "I worked on stock movement and adjustment screens, job orders, CRM leads and procurement screens, including tax details, audit history and linked records.",
          "I added error monitoring so problems in production could be found and fixed faster.",
          "I built the early sidebar and page layout and added support for installing the web app.",
          "I reviewed and merged 98 pull requests from teammates between July 2024 and January 2025 and helped integrate their work into the frontend.",
        ],
      },
      {
        id: "lessons",
        heading: "What I learned",
        bullets: [
          "Moving the backend to TypeScript with MVC and team coding standards made a multi-team ERP system codebase easier to maintain and extend.",
          "A reusable form layout and a short workshop helped the team keep pages consistent faster than style rules alone. New ERP system form pages were quicker to build.",
          "Caching and API improvements worked well once we measured where the slowdowns were.",
          "Shipping ERP system features ready for real use depended on working closely with business analysts, QA, product teams, UI/UX and senior developers.",
          "Leading a team and mentoring juniors taught me that clear standards and honest feasibility checks matter as much as writing code.",
        ],
      },
    ],
    status: {
      id: "status",
      heading: "Current status",
      paragraphs: [
        "I worked at SuDu AI (formerly A Serious Company) in Kuala Lumpur from April 2024 to February 2025.",
        "SuDu.AI is still running and available at [www.sudu.ai](https://www.sudu.ai). The product has changed since then, so some details may differ from what the team built at the time.",
      ],
    },
    related: ["zenfinance", "miss-valentina", "aimis", "apspace"],
    sources: [
      "My work at SuDu AI (formerly A Serious Company) from April 2024 to February 2025",
      "Official SuDu.AI product site: [www.sudu.ai](https://www.sudu.ai)",
    ],
    disclosure:
      "Based on my work at SuDu AI (formerly A Serious Company) and the official SuDu.AI product site. The product has changed since my time there.",
  },
  {
    slug: "miss-valentina",
    name: "Miss Valentina",
    category: "Archived case study",
    title: "Miss Valentina case study: an archived Discord bot",
    summary:
      "A roleplay-focused Discord bot I built and maintained as a freelance project. I rebuilt it from Python to Node.js with 120+ commands, Gemini AI personas and cross-server features.",
    metaTitle: "Miss Valentina Case Study | Edwin Ng (NotEdwin)",
    metaDescription:
      "An archived case study of Miss Valentina, a Discord bot I rebuilt in Node.js with 120+ commands and Gemini AI personas. The bot is offline and the source is private.",
    role: "Freelance developer",
    dates: "Feb 2024 to Mar 2026",
    statusLabel: "Archived · Bot offline",
    statusDetail:
      "The bot is offline and no longer maintained.",
    statusTone: "archived",
    sourceLabel: "Private",
    sourceDetail: "The source repository is private.",
    technologies: [
      "Node.js",
      "Discord.js",
      "JavaScript",
      "Gemini API",
      "Lovense API",
    ],
    techNote:
      "The earlier version was written in Python before I rebuilt it in Node.js.",
    metrics: [
      {
        value: "120+",
        label: "Commands after the Node.js rebuild",
        attribution: "Rebuild result",
      },
      {
        value: "1,012 to 2,887+",
        label: "Servers reached while the project grew",
        attribution: "While the bot was online",
      },
      {
        value: "185%",
        label: "Growth through partnerships and community work",
        attribution: "While the bot was online",
      },
    ],
    links: [
      {
        label: "Resume (PDF)",
        href: "/Edwin-Ng-Resume.pdf",
        kind: "download",
        description: "Role, dates, historical numbers and features.",
      },
    ],
    overview: {
      id: "overview",
      heading: "Overview",
      paragraphs: [
        "Miss Valentina was a verified Discord bot for roleplay-focused community servers. It had a large command set, moderation and interactive features, AI persona chats, hardware controls and cross-server features.",
        "I worked on it as a freelance developer from February 2024 to March 2026. I rebuilt the code from Python to Node.js, and the bot grew from 1,012 to 2,887+ servers during that time.",
      ],
      bullets: [
        "Who used it: Discord communities that wanted configurable roleplay features, AI personas, interactive commands and cross-server features.",
        "What I worked on: rebuilding the Python codebase in Node.js, growing the bot to 120+ commands, and adding new integrations with consent and safety controls.",
      ],
    },
    contributions: {
      heading: "Contributions",
      intro:
        "I worked on Miss Valentina as a freelance developer from February 2024 to March 2026.",
      groups: [
        {
          label: "Hands-on development",
          items: [
            "I rebuilt the bot from Python to Node.js and expanded it to 120+ commands.",
            "I added Gemini AI personas with group chat and uploaded prompt files.",
            "I built consent-based Lovense API slash commands.",
            "I built Vibepool for cross-server synchronization across Discord servers.",
            "I helped the bot grow from 1,012 to 2,887+ servers.",
          ],
        },
        {
          label: "Project context",
          items: [
            "The client owned the bot and its source code.",
            "The bot grew through partnerships and community work.",
          ],
        },
      ],
    },
    sections: [
      {
        id: "architecture",
        heading: "How it was built",
        paragraphs: [
          "I rebuilt the bot in Node.js with Discord.js and connected it to third-party AI and hardware APIs.",
        ],
        architectureFlow: {
          summary:
            "A Node.js and Discord.js bot connected Discord servers and slash commands to three feature areas: Gemini AI personas, consent-based Lovense hardware control and Vibepool cross-server sync.",
          layers: [
            {
              label: "Discord",
              nodes: [
                {
                  title: "Community servers and members",
                  description:
                    "Roleplay-focused communities used the bot through Discord servers and slash commands.",
                },
                {
                  title: "Commands (120+)",
                  description:
                    "Command set covering moderation, interactive features, AI persona chat and hardware controls.",
                },
              ],
            },
            {
              label: "Bot",
              nodes: [
                {
                  title: "Node.js and Discord.js",
                  description:
                    "One bot service rebuilt from Python to Node.js, handling commands, permissions and calls to third-party APIs.",
                },
              ],
            },
            {
              label: "Integrations and features",
              nodes: [
                {
                  title: "Gemini API",
                  description:
                    "Custom persona chats with group chat and uploaded prompt text files.",
                },
                {
                  title: "Lovense API",
                  description:
                    "Real-time device control through consent-based slash commands.",
                },
                {
                  title: "Vibepool",
                  description:
                    "Cross-server sync with anonymous participation and central remote control across communities.",
                },
              ],
            },
          ],
          notes: [
            "Gemini personas supported group chat and user-uploaded prompt text files.",
          ],
        },
        items: [
          {
            title: "Node.js and Discord.js commands",
            body: "The rebuilt bot ran on Node.js with Discord.js and had 120+ commands. Slash commands were the entry point for the hardware control flow.",
          },
          {
            title: "Gemini AI personas",
            body: "Google Gemini powered custom persona chats. The bot supported group chat and user-uploaded prompt text files so communities could decide how their AI personas behaved.",
          },
          {
            title: "Lovense hardware integration",
            body: "The bot connected to the Lovense API in real time so people could control devices through consent-based slash commands.",
          },
          {
            title: "Vibepool cross-server sync",
            body: "Vibepool shared activity across separate Discord servers, allowed anonymous participation and gave communities central remote control.",
          },
        ],
      },
      {
        id: "decisions",
        heading: "Key choices and challenges",
        steps: {
          title: "Consent-based hardware control",
          summary:
            "Lovense controls run through explicit slash commands, and people opt in before any device action.",
          steps: [
            {
              icon: "message",
              title: "A person runs a slash command",
              description:
                "Slash commands are the entry point for the hardware control flow.",
            },
            {
              icon: "shield",
              title: "Explicit consent first",
              description:
                "People opt in before any action, and every action goes through a clear command.",
            },
            {
              icon: "server",
              title: "Bot calls the Lovense API",
              description:
                "The Node.js and Discord.js bot connects to the Lovense API in real time.",
            },
            {
              icon: "radio",
              title: "Device control responds",
              description:
                "Consent-based controls let people control devices through slash commands.",
            },
          ],
        },
        items: [
          {
            title: "Rebuilding from Python to Node.js",
            body: "I rebuilt the bot from Python to Node.js to improve speed and scaling, and expanded it to 120+ commands. It was a full rebuild.",
          },
          {
            title: "Consent-based hardware control",
            body: "Hardware controls are sensitive, so I built Lovense control around consent-based slash commands. People had to opt in explicitly, and every action went through a clear command.",
          },
          {
            title: "Custom AI personas",
            body: "I built the Gemini integration around custom personas, group chat and uploaded prompt text files so communities could change how their personas behaved without code changes.",
          },
          {
            title: "Growing across communities",
            body: "As the bot grew from 1,012 to 2,887+ servers through partnerships and community work, cross-server features like Vibepool and reliable command handling became more important.",
          },
        ],
      },
      {
        id: "outcomes",
        heading: "Results and evidence",
        paragraphs: ["Results from when the bot was online:"],
        bullets: [
          "120+ commands after the Node.js rebuild.",
          "Servers grew from 1,012 to 2,887+, reported as 185% growth.",
          "Shipped Gemini persona chats (including group chat and uploaded prompt files), consent-based Lovense slash-command control and Vibepool cross-server sync.",
          "The bot had verified Discord status.",
        ],
      },
      {
        id: "lessons",
        heading: "What I learned",
        bullets: [
          "Rebuilding in a new language was a chance to simplify the command structure and fix speed problems.",
          "AI and hardware features need clear consent, safe secret handling and a clear line between settings and user data.",
          "Cross-server features and anonymous participation raised questions about moderation, privacy and identity that had to be designed in early.",
          "Running a bot with 120+ commands over two years showed me how much a consistent command structure and good docs matter for community operators.",
        ],
      },
    ],
    status: {
      id: "status",
      heading: "Current status",
      paragraphs: [
        "Miss Valentina is archived. The project is now offline and no longer maintained due to the passing of my client, Alex Lalonde, the owner of the bot and the individual client of this project.",
      ],
    },
    related: ["zenfinance", "sudu-ai", "aimis", "apspace"],
    sources: [
      "My work as the freelance developer for Miss Valentina from February 2024 to March 2026",
      "The projects section of this site",
    ],
    disclosure:
      "Based on my work as the freelance developer for Miss Valentina from February 2024 to March 2026.",
  },
  {
    slug: "apspace",
    name: "ApSpace",
    category: "Community project",
    title: "ApSpace case study: a Discord timetable bot for APU",
    summary:
      "A public, MIT-licensed Discord bot I built for APU students. It turns the university's public timetable feed into slash-command schedules, room lookups and empty-room search, packaged for self-hosting with Docker.",
    metaTitle: "ApSpace Case Study | Edwin Ng (NotEdwin)",
    metaDescription:
      "How I built ApSpace, a Discord.js bot that turns APU's public timetable feed into slash-command schedules, room lookups and empty-room search, with a Docker-ready self-hosted setup.",
    role: "Solo developer",
    dates: "Jun 2025 to May 2026",
    statusLabel: "Public source · Self-hosted",
    statusDetail:
      "Public on GitHub at [notedwin-dev/ApSpace-Discord-Bot](https://github.com/notedwin-dev/ApSpace-Discord-Bot) with no hosted instance. Server owners run their own copy with a Discord bot token and a PostgreSQL database.",
    statusTone: "public",
    sourceLabel: "Public",
    sourceDetail:
      "MIT-licensed source on GitHub: [notedwin-dev/ApSpace-Discord-Bot](https://github.com/notedwin-dev/ApSpace-Discord-Bot).",
    technologies: [
      "Node.js",
      "Discord.js",
      "JavaScript",
      "Prisma ORM",
      "PostgreSQL",
      "Docker",
    ],
    techNote:
      "The bot is a CommonJS Node.js app. It uses Discord.js for Discord, Prisma ORM with PostgreSQL for storage, Axios for the public timetable feed, node-cron for scheduled refresh and updates, date-fns for dates and dotenv for configuration.",
    links: [
      {
        label: "Public source on GitHub",
        href: "https://github.com/notedwin-dev/ApSpace-Discord-Bot",
        kind: "external",
        description:
          "Source code, Prisma schema and migrations, Dockerfile, changelog and README self-hosting steps.",
      },
    ],
    overview: {
      id: "overview",
      heading: "Overview",
      paragraphs: [
        "ApSpace is a Discord bot I built for APU students. It fetches the university's public weekly timetable feed into a PostgreSQL cache and answers slash commands for class schedules, room schedules and empty rooms. The repository also includes cron jobs and Prisma settings for scheduled channel posts and personal DMs.",
        "I started the repository in June 2025 and kept shipping changes through May 2026: slash commands, an interactive weekly view, room name normalization, per-user module filters, a Docker image and a cache-clearing script. The source is public under the MIT license, and server owners run their own copy.",
      ],
      bullets: [
        "The problem: sharing a weekly class timetable usually meant retyping it by hand, because screenshots were hard to read and keep current.",
        "What it does: timetable views for today, a weekday, a specific date or a whole week; room and empty-room lookups; and per-user excluded modules.",
        "How it runs: self-hosted with Node.js or the included Dockerfile, a Discord bot token and a PostgreSQL database.",
      ],
    },
    timeline: {
      heading: "Project timeline",
      intro:
        "ApSpace grew from a timetable cache and slash commands into a self-hosted bot with interactive views, room tools and per-user filters.",
      entries: [
        {
          role: "Initial bot, timetable cache and commands",
          dates: "Jun 2025",
          points: [
            "Started the repository with a Discord.js bot, a Prisma schema for users, servers and cached timetable entries, and an Axios client for the public weekly timetable feed.",
            "Added node-cron jobs to refresh the cache and run daily and weekly update jobs.",
            "Built slash commands for intake settings, timetable views, room lookups, server settings and help, with README screenshots.",
          ],
        },
        {
          role: "Interactive weekly view and cache checks",
          dates: "Jul 2025",
          points: [
            "Made `/timetable weekly` interactive with select menus for the week, display format and 12-hour or 24-hour time, plus a code block toggle.",
            "Added week autocomplete for the weekly view.",
            "Checked cache expiry on startup and refreshed the timetable when the stored cache was expired or missing.",
          ],
        },
        {
          role: "Module filters, room names and Docker",
          dates: "Aug 2025",
          points: [
            "Added per-user excluded modules and `/timetable manage-modules`, with a multi-select menu, confirm button and reset button.",
            "Normalized room names for imports and queries, with clearer labels for Auditorium, Tech Lab, standard block and online entries.",
            "Added a multi-stage Dockerfile on Node 20 Alpine that exposes port 30001.",
          ],
        },
        {
          role: "Timezone and cache script",
          dates: "Oct 2025 to May 2026",
          points: [
            "Set date-based timetable replies to the `Asia/Kuala_Lumpur` timezone.",
            "Added `npm run clear:cache` to clear cached timetables and optionally refetch them with `--refresh`.",
          ],
        },
      ],
    },
    contributions: {
      heading: "What I built",
      intro:
        "ApSpace is a solo project. I built the bot, the timetable cache and the command set, and it relies on Discord and APU's public timetable feed.",
      groups: [
        {
          label: "Bot and features",
          items: [
            "Built the Discord.js client, slash-command deployment and interaction handlers.",
            "Built the Axios timetable fetch, Prisma models and chunked PostgreSQL cache insert with a 24-hour validity window.",
            "Implemented timetable views for today, a weekday, a date and an interactive weekly flow with display and time controls.",
            "Built empty-room search, normalized room schedules and `/timetable manage-modules` for per-user excluded modules.",
            "Added server channel settings, daily and weekly cron jobs, and Prisma fields for channel posts and personal DMs.",
            "Added the multi-stage Dockerfile and the cache-clearing script.",
          ],
        },
        {
          label: "What the project relies on",
          items: [
            "This is my own project. The source is public under the MIT license.",
            "Discord provides the bot gateway, slash commands and servers. Self-hosters supply their own bot token and client ID.",
            "The timetable cache is built from APU's public weekly timetable JSON feed; the bot does not create or edit timetable data.",
            "PostgreSQL stores cached classes, per-user settings and per-server channel settings through Prisma ORM.",
          ],
        },
      ],
    },
    sections: [
      {
        id: "commands",
        heading: "Commands and features",
        paragraphs: [
          "The commands cover timetables, rooms and settings. Timetable views use the intake code passed to the command or fall back to the user's saved intake code.",
        ],
        items: [
          {
            title: "Personal setup",
            body: "`/setintake` saves a Discord user's intake code, tutorial group and DM preference. When DMs are enabled it sends a test direct message first and reports back if Discord blocks it.",
          },
          {
            title: "Daily, date and weekday schedules",
            body: "`/timetable today`, `/timetable date` and `/timetable daily` show classes for a day, filtered by tutorial group when one is given. The daily view pages through dates with previous and next buttons.",
          },
          {
            title: "Interactive weekly schedule",
            body: "`/timetable weekly` lets a user choose the week, display format and 12-hour or 24-hour time from Discord select menus, then toggle code block output.",
          },
          {
            title: "Room schedules and empty rooms",
            body: "`/timetable room` accepts room names such as `Audi 2`, `Auditorium 1 @ Level 6`, `Tech Lab 4-03` and `B-06-12`, normalizes them and groups the day's classes. `/timetable empty-rooms` lists physical rooms not in use during a time window, grouped by room area and paged across embeds.",
          },
          {
            title: "Per-user module filters",
            body: "`/timetable manage-modules` builds a multi-select list of modules for an intake. Saved choices live on the user record and are hidden from today, daily, weekly and date views, with confirm and reset buttons in the menu flow.",
          },
          {
            title: "Server settings and updates",
            body: "`/schedule channel`, `/schedule intake` and `/schedule disable` configure server-wide timetable embeds and require administrator or moderate members permissions. The cron module builds daily and weekly class embeds for the configured channel and personal DMs, though the current guild lookup skips those sends in the public source.",
          },
          {
            title: "Help",
            body: "`/help` lists commands by timetable, settings or server category.",
          },
        ],
      },
      {
        id: "architecture",
        heading: "How it works",
        paragraphs: [
          "ApSpace is one Node.js process. Discord.js connects it to Discord and dispatches slash commands, select menus and buttons. Prisma ORM connects it to PostgreSQL, where the bot stores the timetable cache alongside user and server settings.",
          "Timetable reads go through a cache layer. Query helpers look for the newest valid timetable; when none exists, the bot fetches the public APU weekly timetable JSON with Axios, replaces expired rows in a transaction, inserts class rows in chunks of 500 and retries the query. Each cached timetable is valid for 24 hours.",
        ],
        steps: {
          title: "Timetable request and cache flow",
          summary:
            "A slash command reads the PostgreSQL timetable cache, and the bot refreshes that cache from the public timetable feed only when it is missing or expired.",
          steps: [
            {
              icon: "message",
              title: "A student runs a slash command",
              description:
                "Discord.js receives the timetable, room or empty-room command and passes it to the interaction handler.",
            },
            {
              icon: "list",
              title: "Resolve the timetable options",
              description:
                "The handler reads the intake code, tutorial group and view options from the command or the user's saved settings.",
            },
            {
              icon: "database",
              title: "Check the PostgreSQL cache",
              description:
                "Query helpers look for the newest valid timetable and exclude expired entries. Each cached timetable is valid for 24 hours.",
            },
            {
              icon: "download",
              title: "Refresh the cache when expired",
              description:
                "When the cache is missing or expired, the bot fetches APU's public weekly timetable JSON with Axios, replaces expired rows in a transaction and inserts class rows in chunks of 500.",
            },
            {
              icon: "send",
              title: "Reply in Discord",
              description:
                "The bot retries the query and sends the class, room or empty-room schedule back as a Discord embed reply.",
            },
          ],
        },
        architectureFlow: {
          summary:
            "A single Node.js and Discord.js bot sits between Discord and a PostgreSQL cache. Timetable queries read the cache, Axios refreshes it from APU's public weekly timetable JSON when needed, and node-cron schedules refresh and notification jobs.",
          layers: [
            {
              label: "Discord",
              nodes: [
                {
                  title: "Servers, channels and DMs",
                  description:
                    "Students run slash commands and use menus, toggles and page buttons. Admins configure a channel and default intake, and users can opt into DMs.",
                },
                {
                  title: "Command surfaces",
                  description:
                    "Timetables, room searches, module filters, personal settings, server updates and help.",
                  items: ["/timetable", "/setintake", "/schedule", "/help"],
                },
              ],
            },
            {
              label: "Node.js bot",
              nodes: [
                {
                  title: "Discord.js client and event handlers",
                  description:
                    "Logs in with the bot token, registers application commands on startup, handles interactions and autocomplete, and formats replies as embeds.",
                },
                {
                  title: "node-cron schedules",
                  description:
                    "Refresh the timetable cache and send daily and weekly channel and DM updates.",
                  items: [
                    "Weekday daily updates",
                    "Friday to Sunday cache refresh",
                    "Sunday weekly refresh and updates",
                  ],
                },
              ],
            },
            {
              label: "Cache and storage",
              nodes: [
                {
                  title: "Prisma ORM and PostgreSQL",
                  description:
                    "Stores cached timetables and class rows, per-user intake, group, excluded modules and DM preference, and per-server channel and intake settings.",
                },
                {
                  title: "Timetable cache helpers",
                  description:
                    "Read the newest unexpired cache for intake, room and empty-room queries. Fetch and replace the cache when it is missing or expired.",
                },
              ],
            },
            {
              label: "Timetable source",
              nodes: [
                {
                  title: "APU public weekly timetable JSON",
                  description:
                    "Fetched over HTTPS with Axios. Each entry maps intake, module code and name, room, group and ISO times into a class schedule row.",
                  items: ["24-hour cache validity", "Batch inserts of 500 rows"],
                },
              ],
            },
          ],
          notes: [
            "Cron expressions in the source: `0 0 * * 1-5` for daily weekday updates, `0 0 * * 5-7` for Friday to Sunday cache refreshes and `0 20 * * 0` for the Sunday weekly refresh and updates.",
            "Room lookups normalize both stored room names and search input. Empty-room results exclude online entries marked `ONLMCO3`.",
            "Server channel posts and personal DMs are skipped in the current source: the update loop looks up each Discord guild with `server.id` (the Prisma record id) instead of the stored Discord `serverId`, so it continues before sending. The daily DM loop also omits the `dmNotifications` check that the weekly loop uses.",
            "The timetable source is the public S3 JSON feed at `https://s3-ap-southeast-1.amazonaws.com/open-ws/weektimetable`.",
          ],
        },
        items: [
          {
            title: "PostgreSQL as a timetable cache",
            body: "The bot replaces expired timetables, creates a new timetable valid for 24 hours and inserts class schedule rows in chunks of 500 inside a transaction. Startup checks whether the cache is expired and fetches a fresh one if needed.",
          },
          {
            title: "Room name normalization",
            body: "A helper maps formats like `Audi 2` to `Auditorium 2`, strips level suffixes, upper-cases standard block codes and provides readable labels. Online entries stay separate from physical rooms.",
          },
          {
            title: "Container packaging",
            body: "The Dockerfile builds in stages on Node 20 Alpine, generates the Prisma client, exposes port 30001 and runs the bot with `npm run start`.",
          },
        ],
      },
      {
        id: "decisions",
        heading: "Design choices and tradeoffs",
        items: [
          {
            title: "Cache the timetable in PostgreSQL",
            body: "Reading schedules from Discord commands should not depend on a fresh network request every time. ApSpace loads the public weekly feed into a Prisma cache, marks entries valid for 24 hours, refreshes on a schedule and repairs a missing cache when a query needs it.",
          },
          {
            title: "Normalize rooms on import and query",
            body: "Timetable data uses inconsistent room names, so the bot standardizes names when it imports entries and when students search. That lets `Audi 2`, `Auditorium 2` and block room codes share one lookup path and keeps online entries out of empty-room results.",
          },
          {
            title: "Keep per-user and per-server settings in the database",
            body: "Each user's intake, tutorial group, excluded modules and DM flag are stored with Prisma, and each server stores its announcement channel and default intake. That lets several students and servers share one bot process while keeping their views separate.",
          },
          {
            title: "Prepare the bot for self-hosting",
            body: "ApSpace needs a Discord bot token, a client ID and a PostgreSQL database, so the repository includes `.env.example`, Prisma migrations, a Dockerfile and README setup steps. Server owners control their own configuration, data and uptime.",
          },
        ],
      },
      {
        id: "verification",
        heading: "What is public to check",
        paragraphs: [
          "The repository contains the Discord.js client, slash-command modules, cron jobs, Prisma schema and migrations, Dockerfile, `.env.example` and README self-hosting steps.",
          "Reading the cron module also shows that the daily and weekly update loop looks up each Discord guild with the Prisma server record id rather than the stored Discord server id. In the current public source that lookup returns nothing, so the channel posts and personal DMs are skipped; the cache refresh jobs are separate and still run.",
          "There is no automated test suite, lint configuration or hosted instance in the project; the `test` script is the default npm placeholder.",
        ],
        bullets: [
          "Public GitHub repository `notedwin-dev/ApSpace-Discord-Bot`, with commits from June 2025 through May 2026.",
          "Prisma schema with six migrations covering users, servers, cached timetables and per-user excluded modules.",
          "MIT license in the LICENSE file and README, copyright 2025 Edwin Ng. The `license` field in package.json still lists ISC.",
          "Cron behavior in the source: cache refreshes fetch and store the timetable, while the daily and weekly update sender exits before sending channel embeds or DMs because the guild lookup uses `server.id` instead of `server.serverId`.",
          "The cache-clearing script is the most recent source change, dated May 2026.",
        ],
      },
      {
        id: "lessons",
        heading: "What I learned",
        bullets: [
          "Caching the upstream timetable in PostgreSQL made command replies depend on the database instead of a live fetch, which meant expiry, refresh and replacement paths all needed to work together.",
          "Real timetable room names vary, so normalization belongs on both the import path and the search path.",
          "Discord interactions carry state across select menus, pagination buttons and confirm steps. Timeouts and per-user checks keep one person's flow from colliding with another's.",
          "Shipping a Dockerfile, `.env.example` and README setup steps lowers the effort for someone else to self-host the bot.",
          "The update job exposed a bug I would fix next: it looks up guilds with the Prisma record id instead of the Discord server id, so scheduled sends never reach the channel or DMs.",
        ],
      },
    ],
    status: {
      id: "status",
      heading: "Current status",
      paragraphs: [
        "ApSpace is a public, MIT-licensed repository on GitHub. There is no hosted ApSpace instance; server owners run their own copy with a Discord bot token, a client ID and a PostgreSQL database.",
        "The most recent source change added the cache-clearing script in May 2026. The repository includes the bot, Dockerfile and setup documentation for self-hosting.",
      ],
    },
    related: ["miss-valentina", "zenfinance", "aimis"],
    sources: [
      "Public GitHub repository: [notedwin-dev/ApSpace-Discord-Bot](https://github.com/notedwin-dev/ApSpace-Discord-Bot)",
      "README, CHANGELOG, LICENSE, package.json, Prisma schema and source files in the public repository",
      "Repository commit dates from June 2025 to May 2026, reviewed December 2026",
    ],
    disclosure:
      "Based on the public notedwin-dev/ApSpace-Discord-Bot repository as reviewed in December 2026. The source is MIT-licensed and self-hosted.",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getCaseStudyUrl(slug: string): string {
  return `${SITE_URL}/projects/${slug}`;
}
