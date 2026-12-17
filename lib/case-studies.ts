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

export interface ContentSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  items?: ContentItem[];
  quote?: ContentQuote;
  architectureFlow?: ArchitectureFlow;
  note?: string;
}

export interface ContributionSplit {
  heading: string;
  intro?: string;
  individual: {
    label: string;
    items: string[];
  };
  team: {
    label: string;
    items: string[];
  };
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
    title: "ZenFinance — privacy-first personal finance case study",
    summary:
      "An independent, privacy-first personal finance tracker that makes the user's own Google Sheet the database — combining monthly spending clarity, client-side encryption and passkeys, permissioned Gemini AI, and an offline-first sync queue.",
    metaTitle:
      "ZenFinance Case Study — Privacy-First Personal Finance | Edwin Ng (NotEdwin)",
    metaDescription:
      "How Edwin Ng built ZenFinance: a React 19 + Vite PWA with Google Sheets as a user-owned database, client-side encryption, passkeys, permissioned Gemini AI, and offline sync.",
    role: "Solo developer — creator, product designer, and full-stack engineer",
    dates: "Jan 2026 – Present",
    statusLabel: "Live app — public source",
    statusDetail:
      "Live at finance.notedwin.dev. The frontend (MIT) and OAuth backend repositories are public; the project is actively maintained.",
    statusTone: "public",
    sourceLabel: "Public",
    sourceDetail:
      "The frontend repository is public and MIT-licensed; the Express OAuth backend repository is also public. No personal financial data, credentials, or API keys are published.",
    technologies: [
      "React 19",
      "Vite",
      "TypeScript",
      "Tailwind CSS v4",
      "Google Sheets API",
      "Google Drive Picker",
      "Google OAuth 2.0",
      "Express.js",
      "Gemini API",
      "Chart.js",
      "React Router",
      "Web Crypto API",
      "WebAuthn / Passkeys",
      "PWA",
      "Vitest",
    ],
    techNote:
      "Verified from the public v2 repository's package.json, source, changelog, and AGENTS.md. The current app is a client-rendered React 19 + Vite PWA with Tailwind CSS v4; Chart.js handles analytics charts and React Router handles routing.",
    links: [
      {
        label: "Live app",
        href: "https://finance.notedwin.dev",
        kind: "external",
        description:
          "Production app at finance.notedwin.dev — requires your own Google account.",
      },
      {
        label: "Frontend source (MIT)",
        href: "https://github.com/notedwin-dev/finance-tracker-app",
        kind: "external",
        description:
          "React 19 + Vite PWA source, changelog, privacy/terms copy, and Vitest tests.",
      },
      {
        label: "OAuth backend source",
        href: "https://github.com/notedwin-dev/finance-tracker-app-backend",
        kind: "external",
        description:
          "Express.js OAuth 2.0 gateway for Google authorization-code exchange and token refresh.",
      },
    ],
    overview: {
      id: "overview",
      heading: "Overview & problem",
      paragraphs: [
        "ZenFinance is an independent, privacy-first personal finance tracker built on a simple premise: the best place for your financial data is somewhere you own and control. Instead of storing transactions in a central application database, it uses the user's own Google Sheet as the source of truth and layers a modern web app, encryption, analytics, and AI on top.",
        "I started ZenFinance in January 2026 to solve a personal spending-visibility problem and have continued maintaining and hardening it through 2026. The product goal is straightforward: make monthly spending visible enough to inform decisions while keeping ownership of the underlying records with the user.",
      ],
      quote: {
        text: "I was spending money too quickly and not knowing where it went. Not knowing how much I spent each month was the biggest bottleneck stopping my money from growing passively.",
        attribution: "Edwin Ng, creator of ZenFinance",
      },
      bullets: [
        "Personal bottleneck: spending too quickly without a clear monthly picture of where the money went.",
        "Product goal: answer “where did my money go this month?” using a spreadsheet the user owns, edits, and can take elsewhere.",
        "Engineering approach: client-side encryption and passkeys, permission-gated Gemini AI, and offline-first sync.",
        "Current status: live independent project with public frontend (MIT) and OAuth backend repositories.",
      ],
    },
    timeline: {
      heading: "Product evolution",
      intro:
        "ZenFinance moved quickly from a first release to a hardened platform, then spent later 2026 improving sync reliability and transaction accuracy.",
      entries: [
        {
          role: "v1.0.0 — Initial tracker",
          dates: "27 Jan 2026",
          points: [
            "Launched basic finance tracking with Google Sheets sync: accounts, transactions, categories, and goals.",
            "Added an early Gemini chat integration for financial advice.",
          ],
        },
        {
          role: "v1.1.0–v1.3.0 — Multi-currency, analytics & Gemini 2.5",
          dates: "29–31 Jan 2026",
          points: [
            "Added multi-currency support, cloud-synced AI chat, per-account analytics, assets and net-worth tracking, and CoinGecko crypto prices.",
            "Introduced AI-powered subscription handling and upgraded the AI model to Gemini 2.5 Flash.",
          ],
        },
        {
          role: "v1.4.0–v1.5.0 — Vault, passkeys & offline mode",
          dates: "1–2 Feb 2026",
          points: [
            "Introduced the AES-GCM Secure Vault for bank details, WebAuthn biometric authentication, dashboard charts, and the DataProvider state layer.",
            "Added multi-device passkey support, Google Sheets link management, offline mode, and trusted-device tracking.",
          ],
        },
        {
          role: "v2.0.0 — Multimodal import & SDK migration",
          dates: "2 Feb 2026",
          points: [
            "Migrated to the @google/genai SDK and added PDF/image bank statement parsing, historical bulk import, backend ESM, and bulk Google Sheets operations.",
            "Fixed PBKDF2 vault decryption errors, asset encryption leaks, and spending-pot arithmetic edge cases.",
          ],
        },
        {
          role: "Sync-queue and transfer hardening",
          dates: "Nov 2026",
          points: [
            "Added an offline sync queue with local replay, reconciliation and repair logic, intent versioning, spreadsheet scoping, and token-refresh recovery.",
            "Refined transaction history with account context and per-account transfer direction, and fixed transfer fee/endpoint balance calculations.",
          ],
        },
      ],
    },
    contributions: {
      heading: "Individual contributions vs project context",
      intro:
        "ZenFinance is a solo independent project. The split below separates what I designed and built from the third-party platforms and boundaries the product depends on.",
      individual: {
        label: "My individual contributions",
        items: [
          "Defined the product direction, data-sovereignty principles, and privacy policy around using the user's own Google Sheets as the database.",
          "Designed and built the React 19 + Vite PWA interface, including accounts, transactions, budgets, goals, subscriptions, assets, analytics charts, and responsive navigation.",
          "Built the Google Sheets data layer and the Express OAuth 2.0 gateway that exchanges and refreshes Google tokens while keeping the client secret server-side.",
          "Implemented the Secure Vault with AES-GCM encryption, PBKDF2 key hashing, WebAuthn passkeys, multi-device credential management, and client-side guards against plaintext leaks.",
          "Integrated Gemini 2.5 Flash for streaming insights and chat, multimodal statement parsing, historical bulk import, and permission-based AI tool actions.",
          "Built and hardened the offline mode, sync queue, replay/reconciliation logic, transfer history fixes, and Vitest coverage for encryption, auth, sync, transfers, and AI tool actions.",
        ],
      },
      team: {
        label: "Project context & boundaries",
        items: [
          "Solo independent project: no company, client, or team owns the application code; the frontend is MIT-licensed and both repositories are public.",
          "The user's Google account is the identity and storage boundary: financial records live in their own Google Sheets/Drive, with no central application database storing them.",
          "Third-party dependencies include Google OAuth, Google Sheets/Drive APIs, the Google Drive Picker, Gemini API, and CoinGecko for crypto prices.",
          "ZenFinance is a tracking and insight tool, not financial advice; the live site's Terms of Service describe the app as provided “as-is”.",
        ],
      },
    },
    sections: [
      {
        id: "why",
        heading: "Why ZenFinance exists",
        paragraphs: [
          "The original motivation was behavioural, not technical. I was spending money too quickly and did not know where it went. Not knowing how much I spent each month made it hard to judge what was actually available to save or invest — and that felt like the biggest bottleneck stopping my money from growing passively.",
          "The design response was to treat visibility and ownership as the same problem. Conventional finance apps offer dashboards and insights in exchange for storing transaction history on their servers. ZenFinance asks what a tracker looks like when the user can inspect, edit, export, and keep the underlying spreadsheet, and when the app acts as an interface on top of that record rather than its owner.",
          "That is why data sovereignty is the organising principle rather than a marketing footer. Google Sheets is not a bolted-on export feature; it is the primary database, and the architecture has to deliver a modern app experience without a central server storing financial records.",
        ],
        bullets: [
          "Clarity first: give a monthly view of spending and balances that is simple enough to act on.",
          "Ownership by default: keep records in a user-owned spreadsheet that can be edited, exported, or unlinked at any time.",
          "Permission over automation: let AI assist with analysis and actions, but require explicit approval before it changes data.",
          "Resilience under real use: keep working offline, queue failed cloud writes, and repair sync state instead of losing entries.",
        ],
      },
      {
        id: "architecture",
        heading: "Architecture & data flow",
        paragraphs: [
          "ZenFinance is a browser-first application. The React 19 + Vite PWA owns the interface, local persistence, encryption, and sync queue. The user's Google Sheets/Drive stores their records, while a small Express backend exists only to complete the Google OAuth 2.0 Authorization Code Flow without exposing the client secret in the browser.",
          "This separation keeps the trust boundary small: the OAuth gateway handles token exchange and refresh, not financial records. Gemini is integrated as an optional AI layer for insights, chat, and statement parsing, with tool actions gated behind user permission.",
        ],
        architectureFlow: {
          summary:
            "Browser-first architecture: the React PWA owns the UI, local encrypted state, and offline sync queue; Google Sheets/Drive stores user-owned records; the Express gateway only handles Google OAuth; Gemini powers optional, permission-gated AI features.",
          layers: [
            {
              label: "Browser client",
              nodes: [
                {
                  title: "React 19 + Vite PWA",
                  description:
                    "Installable single-page app with dashboards, accounts, transactions, budgets, goals, subscriptions, assets, analytics, and AI chat.",
                  items: [
                    "React Router 7 navigation",
                    "Chart.js analytics visualisations",
                    "Tailwind CSS v4 interface",
                  ],
                },
              ],
            },
            {
              label: "Local state & security",
              nodes: [
                {
                  title: "Local persistence & offline sync queue",
                  description:
                    "Data is cached locally for offline use. Failed cloud writes are queued with intent versioning and replayed when sync recovers.",
                },
                {
                  title: "AES-GCM vault + passkeys",
                  description:
                    "Sensitive details are encrypted client-side before sync using Web Crypto and PBKDF2-derived keys; WebAuthn passkeys unlock the vault across devices.",
                },
              ],
            },
            {
              label: "User-owned data & auth",
              nodes: [
                {
                  title: "Express OAuth 2.0 gateway",
                  description:
                    "Exchanges Google authorization codes, refreshes access tokens, and keeps the Google client secret server-side — no financial database.",
                  items: ["/auth/google", "/auth/refresh"],
                },
                {
                  title: "Google Sheets & Drive",
                  description:
                    "The user's own spreadsheet is the source of truth. Link management lets the user connect or unlink a sheet at any time.",
                },
              ],
            },
            {
              label: "Optional AI layer",
              nodes: [
                {
                  title: "Gemini 2.5 Flash via @google/genai",
                  description:
                    "Streaming insights/chat, PDF and image statement parsing, and tool proposals. Data-changing tools require explicit user approval.",
                },
              ],
            },
          ],
          notes: [
            "Financial records live in the user's own Google Sheets/Drive; no central application database stores them.",
            "The OAuth backend only handles Google authorization-code exchange and token refresh; the Google client secret stays server-side.",
            "AI features are opt-in, and action tools are permission-gated; supporting context is sent to Gemini only when those features are used.",
          ],
        },
        items: [
          {
            title: "Google Sheets as the primary database",
            body: "The app reads and writes structured records in the user's own spreadsheet. Cloud chat history can also sync to Sheets, and bulk row inserts keep large imports within Google API limits.",
          },
          {
            title: "Google Drive Picker & link management",
            body: "Users select or link their own spreadsheet through Google's picker and can explicitly link or unlink it from Profile settings, keeping the storage connection visible and reversible.",
          },
          {
            title: "Small backend, narrow responsibility",
            body: "The Express backend implements the OAuth Authorization Code Flow, token refresh, and an auth proxy for unauthenticated requests. It exists to protect the OAuth client secret, not to hold user financial data.",
          },
        ],
      },
      {
        id: "security",
        heading: "Security & privacy architecture",
        paragraphs: [
          "Privacy is enforced in code rather than promised only in a policy. Sensitive data is encrypted in the browser before it reaches Google Sheets, authentication is reinforced with passkeys, and security-sensitive behaviour is treated as an invariant with tests around it.",
        ],
        items: [
          {
            title: "Client-side AES-GCM vault",
            body: "The Secure Vault encrypts sensitive bank details with AES-GCM through the Web Crypto API. PBKDF2 key hashing and vault migration fixes prevent decryption failures when switching passwords or devices, and later fixes closed asset-encryption gaps caused by inconsistent boolean values from Sheets.",
          },
          {
            title: "WebAuthn passkeys & local key protection",
            body: "Biometric authentication via WebAuthn unlocks sensitive data. Multi-device passkey support lets users register and manage credentials across devices, while vault passwords are encrypted with local device keys before being stored in session storage.",
          },
          {
            title: "Security invariants and tests",
            body: "Repository guidance requires sensitive account details to be encrypted before outbound sync, forbids trusting an isEncrypted flag on its own, and prevents decrypted details from being logged. Vitest tests exercise encryption, vault recovery, auth refresh, and sync failure paths.",
          },
          {
            title: "Privacy policy aligned with the data model",
            body: "The public Privacy Policy describes the Data Sovereignty Model: no central server storage of financial data, OAuth scopes limited to the ZenFinance spreadsheet and profile, and deletion handled through the user's own Drive. The policy also states clearly that security depends on the user's device and Google account.",
          },
        ],
      },
      {
        id: "ai",
        heading: "Permissioned AI & statement parsing",
        paragraphs: [
          "AI is useful in personal finance only if it can see context, but giving a model unrestricted control over financial records is the wrong trade-off. ZenFinance treats Gemini as an assistant layer: it can analyse and propose actions, while the user remains the authority that approves changes.",
        ],
        items: [
          {
            title: "Gemini 2.5 Flash via @google/genai",
            body: "The v2.0.0 migration moved the ecosystem to the @google/genai SDK for streaming financial insights, full-screen AI chat, and richer analysis with formatted Markdown reports.",
          },
          {
            title: "Permission-based tool system",
            body: "AI tools that would create or modify financial data must be explicitly approved by the user. The model can suggest an action with context, but it does not silently execute writes against the user's records.",
          },
          {
            title: "Multimodal statement parsing & bulk import",
            body: "Users can upload PDF or image bank statements for transaction extraction using Gemini's vision capabilities. Historical bulk import was designed to add years of past transactions without disrupting current account balances or triggering incorrect opening-balance deltas.",
          },
          {
            title: "Optional data sharing, explicit boundary",
            body: "AI features are opt-in, and relevant context is sent to Gemini only when those features are used. The underlying records remain in the user's Google Sheets; AI chat sessions can optionally be synced to Sheets for portability.",
          },
        ],
      },
      {
        id: "reliability",
        heading: "Offline-first reliability & sync",
        paragraphs: [
          "Without a central database, the browser has to be rigorous about persistence. ZenFinance combines local-first storage, an installable PWA shell, and a sync queue that treats cloud writes as replayable intents rather than one-shot requests.",
        ],
        items: [
          {
            title: "Offline mode and PWA support",
            body: "The app persists data locally and exposes offline status so users can keep reviewing and entering transactions without a connection. vite-plugin-pwa provides the installable app shell.",
          },
          {
            title: "Queue, replay, reconcile, repair",
            body: "November 2026 work added an offline sync queue that stores failed cloud writes locally and replays them after connectivity returns. The cycle includes reconciliation and repair logic, intent versioning, spreadsheet scoping, and recovery from expired OAuth tokens.",
          },
          {
            title: "Transfer and balance accuracy",
            body: "Transaction changes keep linked account and pot balances consistent. Recent fixes distinguish independent transfers from account transfers, preserve fee and endpoint semantics in balance charts, and handle legacy date formats and currency precision safely.",
          },
          {
            title: "Targeted automated tests",
            body: "Vitest coverage concentrates on the highest-risk logic: AES-GCM encryption and vault decryption, sync queue and recovery, auth token refresh, transfer history calculations, and AI tool actions.",
          },
        ],
      },
      {
        id: "tradeoffs",
        heading: "Constraints & trade-offs",
        paragraphs: [
          "Data sovereignty is a set of deliberate trade-offs, not a claim that ZenFinance is the right architecture for every finance product. The constraints below are part of the design and are documented so the engineering choices can be judged honestly.",
        ],
        items: [
          {
            title: "Google account and Sheets dependency",
            body: "Users need a Google account, and the app inherits Google Sheets API quotas and rate limits. Bulk row inserts and batching reduce that pressure, but a spreadsheet is not a relational database: there are no server-enforced constraints or database transactions to lean on.",
          },
          {
            title: "Security depends on the device and Google account",
            body: "Client-side encryption lowers what a server or spreadsheet leak exposes, but the security boundary still includes the user's device and Google account. Losing access to either can affect recovery, which is why the Privacy Policy states this dependency plainly.",
          },
          {
            title: "Offline sync complexity moves to the client",
            body: "Removing a central application database does not remove distributed-state problems; it relocates them. Every offline-capable mutation path must respect intent versioning, spreadsheet scoping, replay ordering, and repair logic when live writes are overwritten.",
          },
          {
            title: "AI capability requires explicit data sharing",
            body: "Gemini features cannot work without sending selected context to the AI provider. Permission prompts add friction by design, and generated insights or statement extractions still need user review. ZenFinance is a tracking tool, not financial advice.",
          },
        ],
      },
      {
        id: "lessons",
        heading: "Lessons learned",
        bullets: [
          "Data ownership is an architecture decision: choosing Google Sheets as the database, encrypting in the browser, and keeping the backend out of the data path makes the privacy promise concrete rather than aspirational.",
          "AI in a sensitive domain needs a permission boundary: letting the model propose actions while requiring explicit approval keeps assistance useful without handing over autonomous control.",
          "Offline-first makes sync a product feature: queueing, replay, reconciliation, repair, and targeted tests matter as much as dashboards and charts.",
          "Small, frequent releases build momentum, but hardening takes longer than the first launch: v1.0.0 became v2.0.0 within six days, while the later sync-queue and transfer fixes show where the real complexity lived.",
        ],
      },
    ],
    status: {
      id: "status",
      heading: "Current status",
      paragraphs: [
        "ZenFinance is live at https://finance.notedwin.dev as an independent project and remains actively maintained.",
        "The frontend repository is public and MIT-licensed, and the Express OAuth backend repository is also public. The backend's hosted deployment URL is not linked; the repository source is the reference for its token-exchange and refresh endpoints.",
        "Data created in the app belongs to the user and is stored locally and in their own Google Sheets/Drive.",
      ],
    },
    related: ["sudu-ai", "miss-valentina", "aimis"],
    sources: [
      "Public frontend repository: notedwin-dev/finance-tracker-app (README, landing page, Privacy Policy, Terms of Service, CHANGELOG, AGENTS.md, package.json, source, and tests)",
      "Public backend repository: notedwin-dev/finance-tracker-app-backend (README and Express OAuth source)",
      "Public commit history, including PR #29 (offline sync queue, Nov 2026) and PR #30 (transaction history layout, Nov 2026)",
      "Live application https://finance.notedwin.dev, checked for availability and metadata",
      "My own account of personal motivation and design intent (December 2026)",
    ],
    disclosure:
      "Written from my own account of personal motivation. Technical details are grounded in the public frontend/backend repositories, changelog, commit history, and Privacy Policy as of December 2026. Personal outcome is presented as motivation and design intent only; no unmeasured savings or behaviour-change results are claimed. No personal financial data, credentials, or API keys are published.",
  },
  {
    slug: "aimis",
    name: "AIMIS",
    category: "Independent final-year project",
    title: "AIMIS — AI mock interview simulator case study",
    summary:
      "My final-year project: a voice-first AI mock interview platform where candidates practise in LiveKit rooms, receive criteria-weighted feedback reports, and opt in to recruiter discovery — built with Next.js, PostgreSQL/Prisma, and bring-your-own AI provider keys encrypted with AES-256-GCM.",
    metaTitle:
      "AIMIS Case Study — AI Mock Interview Simulator | Edwin Ng (NotEdwin)",
    metaDescription:
      "My final-year project AIMIS: a voice mock-interview platform with BYOK AI providers, AES-256-GCM key encryption, weighted rubric feedback, Next.js, PostgreSQL/Prisma, and LiveKit.",
    role: "Solo developer — final-year project; designed and built the full-stack app, database schema, provider integrations, and LiveKit voice agent worker",
    dates: "Oct 2026 – Dec 2026",
    statusLabel: "Live demo — public source",
    statusDetail:
      "Live at aimis.notedwin.dev (sign-in required). The repository is public; no license file is declared.",
    statusTone: "public",
    sourceLabel: "Public",
    sourceDetail:
      "The repository notedwin-dev/ai-mock-interview is public, including its source, Prisma schema and migrations, tests, and deployment docs. No provider keys, credentials, résumés, or interview transcripts are published.",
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
      "Verified from the public repository's README, package.json, Prisma schema and migrations, source, and repository tree in December 2026. The app is Next.js 16.4 with React 19.3, PostgreSQL 17 via Prisma 7.10 and @prisma/adapter-pg; live interview rooms use LiveKit with a separate LiveKit Agents worker deployed to LiveKit Cloud.",
    links: [
      {
        label: "Live demo",
        href: "https://aimis.notedwin.dev",
        kind: "external",
        description:
          "Production app at aimis.notedwin.dev — sign in or create an account to practise a mock interview.",
      },
      {
        label: "Public source on GitHub",
        href: "https://github.com/notedwin-dev/ai-mock-interview",
        kind: "external",
        description:
          "Next.js app, Prisma schema and migrations, LiveKit agent worker, tests, and deployment docs.",
      },
    ],
    overview: {
      id: "overview",
      heading: "Overview & problem",
      paragraphs: [
        "AIMIS — the AI-Assisted Mock Interview Simulation and Feedback System — is my final-year project (APU3F2605SE). It is a web app where candidates practise job interviews by voice against an AI interviewer, then receive a structured, criteria-based evaluation of each answer.",
        "I built it around a practical gap: rehearsing alone gives you no transcript, no structured scoring, and no interviewer who follows up on what you actually said. AIMIS turns that into a meeting-style room with microphone and speaker checks, spoken questions, live transcription, adaptive follow-ups, and a typed-answer fallback — followed by a feedback report with strengths, improvement areas, and a recommended answer for each question.",
        "The system is bring-your-own-key by design. Candidates configure speech recognition, the interviewer LLM, text-to-speech, and the feedback scorer independently, or choose a pre-configured realtime runtime. Keys are encrypted at rest with AES-256-GCM, write-only in the UI, and used only on the server; a failed provider is reported rather than silently replaced.",
        "Profiles are private by default. Recruiters can discover only candidates who explicitly publish their profile, and résumés are visible only while active sharing consent exists.",
      ],
      bullets: [
        "What it does: voice-first mock interviews with an AI interviewer, adaptive follow-ups, live transcripts, interview history, and a typed-answer fallback.",
        "Feedback: an overall score, strengths, improvement areas, and per-answer feedback with a recommended answer, weighted across five criteria and three evaluation styles.",
        "Privacy defaults: private profiles, opt-in recruiter discovery, revocable résumé consent, data export, and account deletion with a seven-day grace period.",
        "Current status: live demo at aimis.notedwin.dev (account required) with public source on GitHub; no license file is declared.",
      ],
    },
    timeline: {
      heading: "Build timeline",
      intro:
        "Dates below come from the public repository history: the initial Create Next App commit is dated 12 October 2026, the project scaffold and migrations landed on 13 November 2026, and feature development continued through 16 December 2026.",
      entries: [
        {
          role: "Scaffold, schema, auth & provider vault",
          dates: "12 Oct – 14 Nov 2026",
          points: [
            "Started from a Create Next App commit on 12 October 2026, then established the Next.js 16 + Prisma 7 + Docker scaffold, engineering conventions, Vitest/CI gate, and the initial migration on 13 November 2026.",
            "Added Auth.js v5 credentials authentication with Argon2id, BYOK provider credential encryption with AES-256-GCM, an SSRF base-URL guard, and the provider preset registry.",
          ],
        },
        {
          role: "Typed interview slice, profiles & provider configuration",
          dates: "15 Nov 2026",
          points: [
            "Built the typed interview vertical slice: session lifecycle, typed turns, and transcript persistence.",
            "Implemented private-by-default candidate profiles with résumé upload and revocable consent, plus provider configuration CRUD, capability probes, and model/voice discovery.",
          ],
        },
        {
          role: "Voice rooms, evaluation & hardening",
          dates: "Late Nov – Dec 2026",
          points: [
            "Added LiveKit WebRTC rooms and the LiveKit Agents worker, realtime transcript handling, scheduled invitations, and planned-question generation.",
            "Implemented the evaluation service and feedback report across five weighted criteria and three styles, then fixed malformed-JSON repair and 0/5 scoring edge cases in December 2026.",
            "Hardened turn capture, reconnect/re-entry, transcript ordering, provider error messages, candidate-review recordings with 24-hour retention, and account export and seven-day deletion.",
          ],
        },
      ],
    },
    contributions: {
      heading: "What I built vs. project context",
      intro:
        "AIMIS is a solo final-year project, so the application, data model, provider layer, and agent worker are my work. The second column separates the platforms and product boundaries the project depends on.",
      individual: {
        label: "What I designed and built",
        items: [
          "I designed and built the Next.js 16 App Router app: candidate dashboard and interview planner, meeting-style interview room, feedback reports, profile and résumé management, and recruiter discovery.",
          "I modelled the PostgreSQL database in Prisma 7: 15 tables and 17 append-only migrations covering accounts, candidate profiles, résumés, provider configurations, interview sessions, generation, planned questions, conversation messages, assessment units, evaluations, criterion scores, and recordings.",
          "I built the BYOK provider layer: eight presets plus a custom OpenAI-compatible endpoint across speech recognition, LLM, text-to-speech, and scoring, with AES-256-GCM envelope encryption, key-version support, write-only key handling, and server-side base-URL validation.",
          "I built the LiveKit voice stack: WebRTC room tokens and lifecycle, an AI interviewer worker deployed to LiveKit Cloud, realtime transcript handling, adaptive follow-ups, and a typed-answer fallback.",
          "I built the evaluation pipeline: a five-criterion 0–5 rubric, three weighting modes, server-computed weighted scores, one evaluation per interview with bounded retries and manual retry, malformed-JSON repair, and per-answer feedback with recommended answers.",
          "I implemented privacy and account controls — private-by-default profiles, opt-in recruiter visibility, revocable résumé consent, data export, seven-day account deletion, and consent-based candidate-review recordings with 24-hour retention — plus 147 Vitest test files and a GitHub Actions CI gate.",
        ],
      },
      team: {
        label: "Project context & boundaries",
        items: [
          "I built AIMIS independently as my final-year project (APU3F2605SE), and the public repository is under my notedwin-dev account.",
          "BYOK lets candidates choose providers per capability; exact model IDs are preserved, and provider failures are surfaced with actionable messages instead of silent substitutions.",
          "The public repository carries no license file; it is public for review and reference, with no open-source licence terms declared.",
          "The demo requires an account, and the public repository contains no provider keys, user credentials, résumés, interview transcripts, or personal data.",
          "AI evaluation is practice guidance, not a hiring decision; the admin portal is deferred and camera or recorded media is never used as AI input.",
          "Third-party platforms include Vercel for app hosting, LiveKit Cloud for the agent worker, PostgreSQL, optional Upstash Redis caching, and local volume or S3-compatible résumé storage.",
        ],
      },
    },
    sections: [
      {
        id: "architecture",
        heading: "Architecture & data flow",
        paragraphs: [
          "AIMIS splits into two runtimes: the Next.js 16 web app owns the product, persistence, and API routes, while a separate LiveKit Agents worker conducts the spoken interview inside LiveKit WebRTC rooms. Keeping them separate let me deploy the web app to Vercel and the agent to LiveKit Cloud, and kept the realtime worker from becoming a second copy of the product logic.",
          "The app is API-first: pages live under the App Router, while auth-guarded route handlers under /api/v1 manage interviews, invitations, turns, transcripts, provider configuration, profile and résumé consent, account export and deletion, and LiveKit webhooks. Next.js 16 replaces middleware.ts with proxy.ts for redirects only, so authorization stays in route handlers.",
        ],
        architectureFlow: {
          summary:
            "A Next.js 16 app on Vercel handles the candidate and recruiter UI and API routes; Auth.js sessions and PostgreSQL via Prisma hold application data; a separate LiveKit Agents worker runs AI interview roles inside LiveKit WebRTC rooms; provider adapters call the candidate's own encrypted ASR, LLM, TTS and scoring endpoints.",
          layers: [
            {
              label: "Client & UI",
              nodes: [
                {
                  title: "Next.js 16 App Router + React 19",
                  description:
                    "Candidate dashboard, interview planner, meeting-style interview room, feedback reports, recruiter search, and provider configuration, styled with Tailwind CSS 4.",
                  items: [
                    "Waiting room with microphone and speaker checks",
                    "Live transcript and typed-answer fallback",
                    "Write-only provider key fields",
                  ],
                },
              ],
            },
            {
              label: "Application & API",
              nodes: [
                {
                  title: "Route handlers under /api/v1",
                  description:
                    "Auth-guarded endpoints for interviews, invitations, turns, transcripts, evaluation, profiles, résumés, provider configuration, account export and deletion, plus LiveKit webhooks.",
                },
                {
                  title: "Evaluation service",
                  description:
                    "Scores assessment units (a question and its follow-ups) once per interview across five criteria, computes weighted totals server-side, and exposes retry controls.",
                },
              ],
            },
            {
              label: "Realtime voice & AI",
              nodes: [
                {
                  title: "LiveKit WebRTC rooms",
                  description:
                    "Meeting-style voice rooms with server-issued tokens, room lifecycle webhooks, and a separate LiveKit Agents worker deployed to LiveKit Cloud.",
                },
                {
                  title: "Agent worker & provider adapters",
                  description:
                    "One worker serves both interview planning and interviewer roles. Custom mode composes candidate-configured ASR, LLM and TTS; realtime mode uses a pre-configured Gemini Live, OpenAI or ElevenLabs runtime.",
                },
              ],
            },
            {
              label: "Data, auth & security",
              nodes: [
                {
                  title: "PostgreSQL 17 + Prisma 7",
                  description:
                    "15 tables covering users, profiles, résumés, provider configurations, interview sessions, generation, messages, assessment units, evaluations and recordings; 17 append-only migrations.",
                },
                {
                  title: "Auth.js v5 + BYOK vault",
                  description:
                    "Credentials auth with Argon2id and JWT sessions; résumés in local or S3-compatible storage; optional Upstash Redis cache; provider keys encrypted with versioned AES-256-GCM envelopes.",
                },
              ],
            },
          ],
          notes: [
            "The Next.js app and the LiveKit agent worker are separate deployments: Vercel hosts the app and LiveKit Cloud runs the worker, with Docker Compose included for self-hosting.",
            "Provider API keys are encrypted at rest, never returned to the browser, and decrypted only immediately before an outbound server call.",
            "Camera and recorded media are never used as AI input; evaluation is practice guidance, not a hiring decision.",
          ],
        },
        items: [
          {
            title: "Two runtimes, one session model",
            body: "The web app creates interview sessions, issues LiveKit tokens, and persists transcripts and turns; the worker follows the shared interview generation contract and calls back to the app origin so session state stays in sync. The same product flow supports a typed-answer fallback when voice is not practical.",
          },
          {
            title: "Database, storage & migrations",
            body: "PostgreSQL 17 is accessed through Prisma 7 and @prisma/adapter-pg; the schema has 15 tables and 17 append-only migrations. Résumés live in a local volume or an S3-compatible bucket, and Upstash Redis provides an optional shared cache for provider and ownership lookups.",
          },
          {
            title: "Next.js 16 & Prisma 7 specifics",
            body: "Next.js 16 uses proxy.ts instead of middleware.ts for redirects only, keeping authorization in route handlers. Prisma 7 reads its configuration from prisma7.config.ts and uses a driver adapter; standalone output is enabled only for the Docker build.",
          },
        ],
      },
      {
        id: "providers",
        heading: "Bring-your-own-key provider layer",
        paragraphs: [
          "Instead of hard-coding one AI vendor, AIMIS lets each candidate choose speech recognition (ASR), the interviewer LLM, text-to-speech (TTS), the feedback scorer, and an optional realtime runtime independently. That makes the app usable across different budgets, regions, and model preferences, and keeps the project from carrying every candidate's inference bill.",
          "Eight presets cover Google, OpenAI, Anthropic, DeepSeek, Z.ai GLM, Qwen, Fish Audio, and ElevenLabs, alongside a custom OpenAI-compatible endpoint with per-capability settings. The provider registry declares which capabilities each preset can serve — for example, Speech API and Realtime on OpenAI, native TTS and ASR on Fish Audio, and LLM/scorer capabilities on DeepSeek, Z.ai GLM, and Qwen.",
        ],
        items: [
          {
            title: "Encrypted, versioned credential storage",
            body: "Saved keys are sealed with AES-256-GCM using a fresh 12-byte IV and 16-byte auth tag per encryption, and stored as a versioned envelope (v<version>:<iv>:<tag>:<ciphertext>) next to the key version recorded in the database. The master key lives outside the database; rotation can retain legacy keys so older rows stay decryptable. Decryption fails closed if a key version is missing or the auth tag does not verify.",
          },
          {
            title: "Write-only UI, server-only use",
            body: "Provider keys are write-only in the configuration UI and never sent to the browser or written to logs. Plaintext keys are decrypted immediately before an outbound provider call and are not cached. Exact model IDs are stored and preserved.",
          },
          {
            title: "Capability probes & model discovery",
            body: "The provider layer includes capability probes and discovery calls for models and voices, so the UI can suggest valid choices while keeping the exact model ID. Probe and stream utilities cover different wire formats, including native Fish Audio ASR/TTS and Google Gemini TTS.",
          },
          {
            title: "Base-URL guard & explicit failure",
            body: "Custom endpoints are validated server-side: URLs must be absolute, use an allowed protocol, contain no credentials, and avoid localhost, private, loopback, link-local/metadata and internal hostnames or literal addresses. When a provider fails, the app reports what failed and what to do instead of quietly substituting another provider or model.",
          },
          {
            title: "Realtime vs composed modes",
            body: "Candidates can run a pre-configured realtime agent runtime (Gemini Live by default, with OpenAI and ElevenLabs supported by the worker) or compose their own ASR, LLM, and TTS providers. The worker keeps both paths under one LiveKit agent deployment using role-based dispatch metadata.",
          },
        ],
      },
      {
        id: "evaluation",
        heading: "Voice interviews & criteria-based evaluation",
        paragraphs: [
          "The interview flow is built around a meeting-style room rather than a chat box. Candidates pick a target role, job description, interview type, and evaluation style, pass through microphone and speaker checks in a waiting room, and then answer spoken questions. The interviewer adapts follow-up questions to each answer; a live transcript runs alongside, and candidates can type an answer when voice is not workable.",
          "When the interview ends, evaluation runs on assessment units — a question together with its follow-ups — once per interview. The report combines an overall score, strengths, improvement areas, and per-answer feedback with a recommended answer.",
        ],
        items: [
          {
            title: "Five criteria, three weighting styles",
            body: "Every answer is scored 0–5 on relevance; accuracy and correctness; depth and evidence; structure and reasoning; and communication and reflection. Supportive, Balanced, and Rigorous modes change the weights: Supportive puts 25% each on relevance and communication, Balanced puts 25% on accuracy, and Rigorous puts 30% on accuracy and 25% on structure. Weights are stored as integer basis points so they sum exactly.",
          },
          {
            title: "Scores computed in application code",
            body: "The model supplies per-criterion scores, but the weighted unit and overall totals are always calculated in code — never trusted from the model's arithmetic. The overall score averages each criterion across assessed units before applying mode weights, so one long answer cannot dominate the result. A genuinely empty answer scores 0 rather than being clamped to 1.",
          },
          {
            title: "Bounded retries & repair",
            body: "Evaluation runs once per interview with bounded retries and a manual Retry action. Recent fixes allowed 0/5 scores so feedback always generates, and repaired malformed model JSON before schema validation so a formatting hiccup does not strand the report.",
          },
          {
            title: "History & reports",
            body: "Interview history, transcripts, and feedback reports stay available until the owner deletes them. Reports preserve the rubric and prompt versions with the scorer provider and model identity, and per-answer criteria include evidence and rationale.",
          },
        ],
      },
      {
        id: "privacy",
        heading: "Privacy, consent & account controls",
        paragraphs: [
          "Interview practice involves transcripts, career history, and sometimes résumés, so privacy defaults are part of the data model rather than a settings-page afterthought. A candidate's profile starts private, and recruiters only ever see an allowlisted projection of what the candidate chooses to publish.",
        ],
        items: [
          {
            title: "Private-by-default profiles & opt-in recruiter discovery",
            body: "Candidate profiles are private by default. A candidate must explicitly publish their profile before it appears in recruiter search; a single public-projection module is the allowlist point for recruiter-visible fields.",
          },
          {
            title: "Résumé consent that can be revoked",
            body: "Résumés are stored in local volume or an S3-compatible bucket and shared with recruiters only while active consent exists. Consent carries a version and timestamp, and revoking it stops future access.",
          },
          {
            title: "Export, deletion & retention",
            body: "Candidates can export their account data and delete their account with a seven-day grace period before permanent deletion; a scheduled purge job, authorized with a secret, cleans up expired accounts and recordings. Optional candidate-review recordings use an explicit consent version, a 15 MB upload cap, and a 24-hour retention window.",
          },
          {
            title: "No camera or recorded media as AI input",
            body: "Camera and recorded media are never sent to an AI provider. The README lists that boundary as out of scope by design, and recording policy keeps captured media for the candidate's own review only.",
          },
          {
            title: "No secrets or personal data in the public repo",
            body: "The public repository contains no provider keys, API secrets, résumés, interview transcripts, or personal data. Key encryption and purge secrets are supplied through environment variables, with .env.example as the template.",
          },
        ],
      },
      {
        id: "decisions",
        heading: "Key decisions & trade-offs",
        paragraphs: [
          "These are the choices that shaped AIMIS most, and the costs that came with them.",
        ],
        items: [
          {
            title: "BYOK over a single hosted model",
            body: "Bring-your-own-key gives candidates control over provider choice, cost, and latency per capability, and avoids the project fronting inference costs for every practice session. The trade-off is setup friction: candidates must configure four capabilities or pick realtime mode, and every failure path has to explain whether the key, model, quota, or endpoint is the problem.",
          },
          {
            title: "Assessment units instead of per-turn scoring",
            body: "I evaluate a question together with its follow-ups as one assessment unit once per interview, rather than scoring each turn in isolation. That costs a single end-of-interview evaluation pass, but it judges follow-ups in context and keeps the report coherent across a conversation.",
          },
          {
            title: "Realtime and composed runtimes side by side",
            body: "Realtime mode hands the spoken loop to a native realtime model for lower orchestration overhead, while custom mode lets candidates mix separate ASR, LLM, and TTS vendors. Supporting both doubles some of the conversation transport and turn-capture work, but it keeps the product flexible and gives a typed fallback when voice is not available.",
          },
          {
            title: "Explicit privacy defaults over discovery volume",
            body: "Private-by-default profiles and revocable résumé consent mean recruiter search starts with fewer visible candidates. I chose that trade-off because interview practice and career documents are sensitive, and explicit opt-in is the only defensible default.",
          },
          {
            title: "Deferring the admin portal and camera AI input",
            body: "I deferred an admin portal for provider, model, and voice catalogues and kept camera and recorded media out of AI input by design. That narrowed the privacy surface and kept the final-year scope realistic; server-side constants remain the source of truth for approved providers, models, and voices in the meantime.",
          },
        ],
      },
      {
        id: "verification",
        heading: "Verification & evidence",
        paragraphs: [
          "I can point to public evidence for every claim above rather than relying on private metrics: the repository contains the app, schema, migrations, tests, and deployment notes, and the live demo responds at aimis.notedwin.dev.",
        ],
        bullets: [
          "The public repository is a TypeScript codebase (Next.js 16.4.6, React 19.3.1, Prisma 7.10.1) with 15 Prisma models across 17 append-only migrations.",
          "The repository tree contains 147 Vitest test files, including coverage for auth, provider encryption and config, the SSRF guard, interview lifecycle, evaluation scoring and schema validation, and UI logic; GitHub Actions runs the lint, typecheck, and test gate.",
          "The live demo returned HTTP 200 at both the landing page and /signin in December 2026; creating an account is required to run an interview.",
          "The README documents the AES-256-GCM BYOK vault, five-criterion evaluation, three evaluation styles, and the separate LiveKit agent worker; source inspection confirmed the envelope format, rubric weights, and 24-hour recording retention.",
        ],
        note: "No candidate score improvements, completion rates, testimonials, or hiring outcomes are claimed here; the public repository does not publish those measurements.",
      },
      {
        id: "lessons",
        heading: "Lessons learned",
        bullets: [
          "Designing for BYO AI providers forced clean capability boundaries: treating ASR, LLM, TTS, and scoring as separate capabilities made probing, testing, and explicit errors much easier than one monolithic provider path would have.",
          "A voice interview is a state machine before it is a model call: turn ownership, transcript ordering, reconnect handling, and capture retries mattered more to reliability than which LLM I picked.",
          "Computing weighted scores in application code and storing rubric versions kept feedback explainable; trusting the model's arithmetic would have hidden bugs instead of surfacing them.",
          "Privacy defaults are easier to enforce when the data model supports them: private profiles, revocable consent, and a deletion grace period all came from a single projection and a single consent state path.",
          "Keeping scope honest — no admin portal yet, no camera input to AI, and no invented outcome metrics — made the final-year project easier to explain and verify.",
        ],
      },
    ],
    status: {
      id: "status",
      heading: "Current status",
      paragraphs: [
        "AIMIS is live at https://aimis.notedwin.dev as my final-year project. The demo requires an account, and the public repository is at https://github.com/notedwin-dev/ai-mock-interview.",
        "The Next.js app is deployed on Vercel and the LiveKit Agents worker on LiveKit Cloud; the repository also includes Docker Compose and agent deployment notes for self-hosting.",
        "The repository is public without a declared license file, and it contains no provider keys, credentials, résumés, or interview transcripts.",
      ],
    },
    related: ["zenfinance", "sudu-ai", "miss-valentina"],
    sources: [
      "Public repository: notedwin-dev/ai-mock-interview (README, package.json, AGENTS.md, IMPLEMENTATION-STATUS.md, Prisma schema and 17 migrations, source, tests, deployment docs, and commit history)",
      "Public commit history (initial Create Next App commit 12 Oct 2026; scaffold and feature development 13 Nov – 16 Dec 2026)",
      "Live application https://aimis.notedwin.dev, checked for landing-page and sign-in availability and metadata in December 2026",
      "Existing portfolio project listing in lib/featured-projects.ts, checked against the repository",
    ],
    disclosure:
      "This case study is based on my public repository and the live demo's public pages as of December 2026, and matches the verified portfolio project entry. It contains no provider keys, credentials, résumés, interview transcripts, or user data. Outcomes are limited to repository-verifiable facts; I do not claim candidate score improvements or hiring results. Dates are taken from the public commit history.",
  },
  {
    slug: "sudu-ai",
    name: "SuDu.AI",
    category: "Professional work",
    title: "SuDu.AI — AI-powered ERP case study",
    summary:
      "My full-stack work on SuDu.AI, an AI-powered ERP integrated with SQL Accounting Software, across my part-time, internship, and full-time contract roles at SuDu AI (formerly A Serious Company).",
    metaTitle:
      "SuDu.AI Case Study — Full Stack ERP Development | Edwin Ng (NotEdwin)",
    metaDescription:
      "My work on SuDu.AI, an AI-powered ERP integrated with SQL Accounting Software — my roles, the backend TypeScript refactor, performance improvements, reusable form-page layout, and team context.",
    role: "Full Stack Developer — part-time, intern, then full-time contract",
    dates: "Apr 2024 – Feb 2025",
    location: "Kuala Lumpur, Malaysia",
    statusLabel: "Professional / company work — source private",
    statusDetail:
      "I delivered this work for SuDu AI (formerly A Serious Company). The product source code is company-owned and private.",
    statusTone: "private",
    sourceLabel: "Private",
    sourceDetail:
      "The source repository is private and not published or linked from this case study.",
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
    techNote:
      "Tools and technologies I used across my roles. Redis appears in my stack listing; internal configuration and schema details are not public.",
    metrics: [
      {
        value: "20 modules",
        label: "Backend modules I refactored from JavaScript to TypeScript with MVC (175 files)",
        attribution: "My individual contribution",
      },
      {
        value: "90%",
        label: "Reduction in page load time I achieved through caching and API optimisation",
        attribution: "My individual contribution, as reported on my resume",
      },
      {
        value: "3s → 225ms",
        label: "Large API response I accelerated through optimisation",
        attribution: "My individual contribution, as reported on my resume",
      },
      {
        value: "227 bugs",
        label: "Bugs we resolved before the SuDu.AI v1 release",
        attribution: "Shared team result — with developers and QA",
      },
    ],
    links: [
      {
        label: "Official SuDu.AI product site",
        href: "https://www.sudu.ai",
        kind: "external",
        description: "The company's website — included for product context only.",
      },
      {
        label: "My public resume (PDF)",
        href: "/Edwin-Ng-Resume.pdf",
        kind: "download",
        description: "Where I list these roles, dates, and reported outcomes.",
      },
    ],
    overview: {
      id: "overview",
      heading: "Overview & problem",
      paragraphs: [
        "SuDu.AI is an AI-powered ERP system integrated with SQL Accounting Software. The product is positioned around intelligent business-process insights, task automation, and demand prediction to improve efficiency and reduce costs.",
        "I worked at SuDu AI (formerly A Serious Company) in Kuala Lumpur across three consecutive engagements: part-time, internship, and a full-time contract. During that time, I helped take the product from an early prototype to a modular, production-ready v1 and then worked on SuDu.AI v2.",
      ],
      bullets: [
        "The problem I worked on: turning an early prototype into a reliable, modular ERP integrated with SQL Accounting Software, then building v2 on a more maintainable typed backend with consistent team standards.",
        "The users were businesses running ERP and accounting workflows, served through the company's product rather than a public demo.",
      ],
    },
    timeline: {
      heading: "Role & timeline",
      intro:
        "I held three consecutive roles at SuDu AI (formerly A Serious Company), as listed on my resume.",
      entries: [
        {
          role: "Part Time Full Stack Web Developer",
          dates: "Apr 2024 – Jul 2024",
          location: "Kuala Lumpur, Malaysia",
          points: [
            "I developed and deployed the frontend using Vue.js and Bootstrap.",
            "I built backend services with Node.js and Express.js for two core ERP modules.",
            "I worked closely with senior developers and business analysts to keep the system reliable and functionally complete.",
          ],
        },
        {
          role: "Full Stack Web Developer — Intern",
          dates: "Jul 2024 – Oct 2024",
          location: "Kuala Lumpur, Malaysia",
          points: [
            "I helped migrate the prototype to SuDu.AI v1, a standard modularised ERP system ready for production.",
            "I worked with other developers and a QA tester to resolve 227 bugs before the v1 release.",
            "I led 1 of 3 teams and was recognised for strong technical performance and leadership potential.",
            "I implemented a caching system and optimised API calls, reducing page load time by 90% and speeding up a large API response from 3s to 225ms.",
            "I built the Progressive Web App (PWA) version with the UI/UX designer and business analyst.",
          ],
        },
        {
          role: "Full Stack Developer — Full Time Contract",
          dates: "Oct 2024 – Feb 2025",
          location: "Kuala Lumpur, Malaysia",
          points: [
            "I led 1 of 3 development teams building SuDu.AI v2, an AI-powered ERP integrated with SQL Accounting Software.",
            "I refactored 20 backend modules (175 files) from JavaScript to TypeScript using MVC architecture to improve maintainability, code structure, and performance.",
            "I worked with product and business teams to evaluate feature feasibility, design database schemas, and define scalable system architecture.",
            "I established coding standards and mentored interns and junior developers; my resume reports a 20% increase in team productivity.",
          ],
        },
      ],
    },
    contributions: {
      heading: "What I built vs. team context",
      intro:
        "Some of my work was hands-on delivery and some was team leadership. I've separated them here so it's clear what I owned and what was shared.",
      individual: {
        label: "What I built and owned",
        items: [
          "I delivered frontend work in Vue.js (with Bootstrap early on) and backend services in Node.js and Express.js for two core ERP modules during my part-time role.",
          "I built a caching system and optimised API calls, reducing page load time by 90% and speeding up a large API response from 3s to 225ms.",
          "I built a reusable Vue form-page layout for create, edit, and view forms across ERP modules, standardising headers, status controls, tables, tabs, content slots, and action buttons so spacing and styling stayed consistent.",
          "I ran a workshop to teach the team how to use the layout to create new form pages quickly.",
          "I refactored 20 backend modules (175 files) from JavaScript to TypeScript using MVC architecture.",
          "I built the PWA version together with the UI/UX designer and business analyst.",
          "I established coding standards and mentored interns and junior developers.",
          "I contributed to feature feasibility reviews, database schema design, and system architecture discussions.",
        ],
      },
      team: {
        label: "Team & company context",
        items: [
          "I led 1 of 3 development teams on SuDu.AI v2, and 1 of 3 teams during my v1 internship, where I was recognised for strong technical performance and leadership potential.",
          "Other developers and a QA tester worked with me on the 227 bug fixes before the v1 release.",
          "The company owned product direction and business requirements, shaped with product, business, and senior stakeholders.",
          "SuDu AI (formerly A Serious Company) owns the SuDu.AI product and its source code; the codebase is private and not linked here.",
          "The 20% team productivity increase was a team-level outcome reported on my resume.",
        ],
      },
    },
    sections: [
      {
        id: "architecture",
        heading: "Architecture & integrations",
        paragraphs: [
          "SuDu.AI is a modular ERP integrated with SQL Accounting Software. I can share details about my application-layer work and the tooling I used.",
        ],
        architectureFlow: {
          summary:
            "The modular ERP architecture I worked in: a Vue.js PWA front end talks to a TypeScript Express.js MVC API backed by PostgreSQL through Prisma, with Redis caching, SQL Accounting integration, and Docker-based deployment on AWS.",
          layers: [
            {
              label: "Client",
              nodes: [
                {
                  title: "Vue.js front end & PWA",
                  description:
                    "Vue.js interface with TailwindCSS and Bootstrap, plus an installable Progressive Web App version I built with the UI/UX designer and business analyst.",
                },
              ],
            },
            {
              label: "Application",
              nodes: [
                {
                  title: "Node.js + Express.js API",
                  description:
                    "REST API organised with a TypeScript MVC structure across 20 backend modules (175 files) that I refactored.",
                  items: [
                    "Caching layer I implemented for page and API performance",
                    "Core ERP modules I delivered across my roles",
                  ],
                },
              ],
            },
            {
              label: "Data & integrations",
              nodes: [
                {
                  title: "PostgreSQL via Prisma ORM",
                  description:
                    "Relational data layer for the ERP's business records, which I designed with the product and business teams.",
                },
                {
                  title: "SQL Accounting Software",
                  description:
                    "External accounting integration that is part of the AI-powered ERP. Implementation details remain company-confidential.",
                },
              ],
            },
            {
              label: "Infrastructure",
              nodes: [
                {
                  title: "Docker on AWS Lightsail",
                  description:
                    "Deployment footprint I worked with across my roles, alongside AWS S3 for object storage and Git for version control.",
                },
              ],
            },
          ],
          notes: [
            "My work spanned the front end, Express.js modules, caching and API optimisation, the reusable form-page layout, and the TypeScript MVC refactor across three roles.",
            "Internal schemas, deployment topology, credentials and integration configuration are confidential and intentionally left out.",
          ],
        },
        items: [
          {
            title: "Vue.js frontend and Progressive Web App",
            body: "I worked on a Vue.js application built with Bootstrap early on and TailwindCSS later. I also built the PWA version with the UI/UX designer and business analyst.",
          },
          {
            title: "Reusable Vue form-page layout",
            body: "I built a shared Vue form-page layout component for create, edit, and view pages across the ERP. It gave every form the same page titles, status controls, content slots, optional tables and tabs, and save/cancel actions, which fixed inconsistent spacing and styling between modules. I also added built-in usage guidance so other developers could pick it up quickly.",
          },
          {
            title: "Express.js API and modular backend",
            body: "I built backend services with Node.js and Express.js. During my part-time role I implemented two core ERP modules, and later I refactored 20 backend modules (175 files) into TypeScript using MVC.",
          },
          {
            title: "Data layer and infrastructure",
            body: "Across my roles I used Prisma ORM, PostgreSQL, Redis, Docker, AWS Lightsail, AWS S3, and Git.",
          },
          {
            title: "SQL Accounting Software integration",
            body: "SuDu.AI integrates with SQL Accounting Software. I'm not able to detail how that integration is implemented.",
          },
        ],
      },
      {
        id: "decisions",
        heading: "Key decisions & challenges",
        items: [
          {
            title: "Moving a JavaScript backend to TypeScript with MVC",
            body: "During v2, I refactored 20 backend modules (175 files) from JavaScript to TypeScript using MVC architecture to improve maintainability, code structure, and performance. It also gave the teams a clearer base for shared coding standards.",
          },
          {
            title: "Turning a prototype into production-ready v1",
            body: "During my internship I helped move the prototype to a production-ready, modularised ERP. Working with developers and a QA tester to resolve 227 bugs was a big part of stabilising the product before v1 shipped.",
          },
          {
            title: "Standardising form pages with a reusable Vue layout",
            body: "Form pages across ERP modules had drifted in spacing and styling. I built a reusable Vue form-page layout to give create, edit, and view forms one consistent structure — titles, status controls, tables and tabs, content slots, and action buttons — and ran a workshop so the team could assemble new form pages quickly with standard styling instead of rebuilding the layout each time.",
          },
          {
            title: "Caching and API response performance",
            body: "I implemented a caching system and optimised API calls, which reduced page load time by 90% and sped up a large API response from 3 seconds to 225ms as reported on my resume. The underlying dataset and benchmark setup aren't publicly disclosed.",
          },
          {
            title: "Aligning three teams on standards",
            body: "As one of three team leads, I established coding standards and mentored interns and junior developers, while working with product and business teams on feasibility, schemas, and architecture.",
          },
        ],
      },
      {
        id: "outcomes",
        heading: "Outcome & evidence",
        paragraphs: [
          "These are the outcomes I reported on my resume. Raw benchmarks, customer data, and the private codebase aren't published; I can only share what the company permits.",
        ],
        bullets: [
          "We moved SuDu.AI v1 from prototype to production-ready, resolving 227 bugs before release.",
          "I reduced page load time by 90% and sped up a large API response from 3s to 225ms through caching and API optimisation.",
          "I refactored 20 backend modules (175 files) from JavaScript to TypeScript using MVC architecture.",
          "I built the PWA version collaboratively, and the coding standards and mentoring I led supported a reported 20% team productivity increase.",
        ],
      },
      {
        id: "lessons",
        heading: "Lessons learned",
        bullets: [
          "I learned that a typed MVC backend and shared coding standards make a multi-team ERP codebase easier to maintain and extend.",
          "I learned that reusable layout primitives plus a short workshop spread consistency faster than style rules alone: the shared Vue form-page layout fixed spacing drift and made new ERP form pages quicker to build.",
          "Performance work pays off when it starts from measurement: caching and API-call optimisation fixed two clearly identified bottlenecks.",
          "Shipping production-ready ERP features depended on close collaboration with business analysts, QA, product teams, UI/UX, and senior developers.",
          "Leading a team and mentoring juniors taught me that clarity on standards and feasibility matters as much as delivering code.",
        ],
      },
    ],
    status: {
      id: "status",
      heading: "Current status",
      paragraphs: [
        "SuDu.AI is professional work I delivered for SuDu AI (formerly A Serious Company). The source code is private and cannot be shared or linked publicly.",
        "The official product site is linked for product context. It's the company's website, not my repository or a demo I own.",
      ],
    },
    related: ["zenfinance", "miss-valentina", "aimis"],
    sources: [
      "My public resume (public/Edwin-Ng-Resume.pdf)",
      "Current portfolio copy (experience and projects sections)",
      "Public product site https://www.sudu.ai, checked for availability only",
    ],
    disclosure:
      "Only information I can publicly share is included. No company source code, internal URLs, credentials, customer data, or confidential architecture details are published. Metrics are reproduced from my public resume and are not independent audit results.",
  },
  {
    slug: "miss-valentina",
    name: "Miss Valentina",
    category: "Archived case study",
    title: "Miss Valentina — Discord bot case study (archived)",
    summary:
      "A roleplay-focused Discord bot built and maintained as a freelance project, rebuilt from Python to Node.js with 120+ commands, Gemini AI personas, Lovense API integration, and cross-server features.",
    metaTitle:
      "Miss Valentina Discord Bot Case Study — Archived | Edwin Ng (NotEdwin)",
    metaDescription:
      "Archived case study of Miss Valentina, a Discord bot rebuilt in Node.js with 120+ commands, Gemini AI personas, and Lovense integration. Offline; source private.",
    role: "Freelance Developer",
    dates: "Feb 2024 – Mar 2026",
    statusLabel: "Archived — bot offline",
    statusDetail:
      "The bot is currently offline and no longer maintained. The source repository is private.",
    statusTone: "archived",
    sourceLabel: "Private",
    sourceDetail:
      "The source repository is private and is not publicly available.",
    technologies: [
      "Node.js",
      "Discord.js",
      "JavaScript",
      "Gemini API",
      "Lovense API",
    ],
    techNote:
      "Stack as listed in the resume and current portfolio copy. The legacy implementation was Python before the rebuild in Node.js.",
    metrics: [
      {
        value: "120+",
        label: "Commands supported after the Node.js rebuild",
        attribution: "Rebuild outcome",
      },
      {
        value: "1,012 → 2,887+",
        label: "Servers reached during the project's growth",
        attribution: "Historical adoption, as reported on resume",
      },
      {
        value: "185%",
        label: "Adoption growth through partnerships and community engagement",
        attribution: "Historical growth, as reported on resume",
      },
    ],
    links: [
      {
        label: "My public resume (PDF)",
        href: "/Edwin-Ng-Resume.pdf",
        kind: "download",
        description:
          "Source for the role, dates, historical metrics, and features on this page.",
      },
    ],
    overview: {
      id: "overview",
      heading: "Overview & problem",
      paragraphs: [
        "Miss Valentina was a verified Discord bot for roleplay-focused community servers, including BDSM roleplay communities. It combined an advanced command system, moderation and interactive features, AI-driven persona conversations, hardware control, and cross-server synchronisation.",
        "I worked on it as a freelance developer from February 2024 to March 2026. I rebuilt the codebase from Python to Node.js, and the bot grew from 1,012 to 2,887+ servers during the project's history.",
      ],
      bullets: [
        "Intended users: specialised Discord communities that wanted configurable roleplay features, AI personas, interactive commands, and cross-server experiences.",
        "Problem addressed: replace a Python codebase with a more scalable Node.js bot, expand the capabilities to 120+ commands, and add advanced integrations while keeping consent and safety controls in the interaction model.",
      ],
    },
    contributions: {
      heading: "Individual contributions vs engagement context",
      intro:
        "I worked as a freelance developer on this project. The scope below is limited to what I can share publicly.",
      individual: {
        label: "My individual contributions",
        items: [
          "I architected and rebuilt the bot, migrating the codebase from Python to Node.js with 120+ commands to improve performance and scalability.",
          "I integrated Google Gemini AI for customizable, persona-based conversations, including group chat and user-uploaded prompt text files.",
          "I developed a real-time Lovense API integration enabling remote device control through secure, consent-based slash commands.",
          "I built \"Vibepool\", a cross-server synchronisation feature supporting anonymous participation and centralised remote control across Discord communities.",
          "I developed the command and interactive feature set described publicly as an advanced command system with moderation and community features.",
          "I scaled adoption through strategic partnerships and community engagement, growing the bot from 1,012 to 2,887+ servers according to my resume.",
        ],
      },
      team: {
        label: "Engagement context & boundaries",
        items: [
          "Freelance engagement: I handled the migration, AI, hardware, and cross-server development described on this page.",
          "Community growth relied partly on partnerships and engagement with server owners and communities; server counts measure adoption, not individual users.",
          "Client ownership: the bot, its private source repository, server configuration, API credentials, and user data belong to the client and are not published.",
          "AI and hardware features depend on third-party services (Google Gemini and Lovense) and their terms; no API keys or generated user content are included here.",
        ],
      },
    },
    sections: [
      {
        id: "architecture",
        heading: "Architecture & integrations",
        paragraphs: [
          "The bot was rebuilt on Node.js with Discord.js and integrated with third-party AI and hardware APIs. Publicly shareable details cover the feature architecture and integration approach; configuration and secrets are omitted.",
        ],
        architectureFlow: {
          summary:
            "A Node.js + Discord.js bot runtime connected Discord servers and slash commands to three feature domains: Gemini AI personas, consent-based Lovense hardware control, and Vibepool cross-server synchronisation. This diagram documents the historical architecture only — the bot is archived and offline.",
          layers: [
            {
              label: "Discord",
              nodes: [
                {
                  title: "Community servers & members",
                  description:
                    "Roleplay-focused communities interacted with the bot through Discord servers and slash commands.",
                },
                {
                  title: "Command layer (120+ commands)",
                  description:
                    "Rebuilt command set covering moderation, interactive features, AI persona chat and hardware controls.",
                },
              ],
            },
            {
              label: "Bot runtime",
              nodes: [
                {
                  title: "Node.js + Discord.js",
                  description:
                    "Single bot service rebuilt from Python to Node.js, coordinating command handling, permissions and third-party API calls.",
                },
              ],
            },
            {
              label: "Integrations & features",
              nodes: [
                {
                  title: "Gemini API",
                  description:
                    "Customizable persona conversations with group-chat support and uploaded prompt text files.",
                },
                {
                  title: "Lovense API",
                  description:
                    "Real-time hardware control gated behind consent-based slash commands.",
                },
                {
                  title: "Vibepool",
                  description:
                    "Cross-server synchronisation with anonymous participation and centralised remote control across communities.",
                },
              ],
            },
          ],
          notes: [
            "Private source, client ownership, server configuration, API credentials and user data are not published.",
            "The bot is offline and no longer maintained; no live demo, invite or OAuth link is provided.",
          ],
        },
        items: [
          {
            title: "Node.js and Discord.js command layer",
            body: "The rebuilt bot runs on Node.js with Discord.js and exposes 120+ commands. Slash commands provide the interaction boundary for the sensitive hardware control flow.",
          },
          {
            title: "Gemini AI personas",
            body: "Google Gemini powers customizable persona-based conversations. The bot supports group chat and self-uploaded prompt text files, letting communities define how their AI personas behave.",
          },
          {
            title: "Lovense hardware integration",
            body: "A real-time integration with the Lovense API enables remote device control through secure, consent-based slash commands. Configuration details and token handling are intentionally not published.",
          },
          {
            title: "Vibepool cross-server sync",
            body: "Vibepool synchronises activity across separate Discord servers, supports anonymous participation, and provides centralised remote control across communities.",
          },
        ],
      },
      {
        id: "decisions",
        heading: "Key decisions & challenges",
        items: [
          {
            title: "Migrating from Python to Node.js",
            body: "The bot was rebuilt from Python to Node.js to improve performance and scalability while expanding the command set to 120+ commands — a full rebuild rather than an incremental patch.",
          },
          {
            title: "Designing consent-based hardware control",
            body: "Hardware integrations are sensitive, so Lovense control was implemented through consent-based slash commands, keeping explicit user opt-in and a clear command boundary in the interaction model.",
          },
          {
            title: "Making AI personas configurable",
            body: "The Gemini integration was designed around customizable personas, group chat, and uploaded prompt text files so communities could tailor interactions without code changes. Prompt content and API keys are never published.",
          },
          {
            title: "Scaling across communities",
            body: "Growth from 1,012 to 2,887+ servers through strategic partnerships and community engagement increased the importance of cross-server features such as Vibepool and reliable command handling.",
          },
        ],
      },
      {
        id: "outcomes",
        heading: "Outcome & evidence",
        paragraphs: [
          "Historical results reported on my public resume:",
        ],
        bullets: [
          "120+ commands supported after the Node.js rebuild.",
          "Server adoption grew from 1,012 to 2,887+ servers, reported as 185% adoption growth.",
          "Shipped Gemini persona conversations (including group chat and uploaded prompt files), consent-based Lovense slash-command control, and Vibepool cross-server synchronisation.",
          "The bot held verified Discord bot status according to the portfolio's project copy.",
        ],
        note: "These are historical figures from when the bot was online, not current server counts or live functionality.",
      },
      {
        id: "lessons",
        heading: "Lessons learned",
        bullets: [
          "A full language migration is an opportunity to simplify command architecture and performance bottlenecks, not just translate syntax.",
          "Hardware and AI integrations need explicit consent, secure secret handling, and clear boundaries between configuration and user data.",
          "Cross-server features and anonymous participation raise design questions around moderation, privacy, and identity that must be built in early.",
          "Maintaining a bot with 120+ commands across a multi-year freelance engagement showed the value of a consistent command structure and documentation for community operators.",
        ],
      },
    ],
    status: {
      id: "status",
      heading: "Current status",
      paragraphs: [
        "Miss Valentina is archived: the bot is currently offline and no longer maintained.",
        "The source repository is private, and there is no public repository, invite, OAuth demo, or interactive demo available; this page documents historical work and technical decisions only.",
      ],
    },
    related: ["zenfinance", "sudu-ai", "aimis"],
    sources: [
      "My public resume (public/Edwin-Ng-Resume.pdf)",
      "Current portfolio site copy (projects section)",
    ],
    disclosure:
      "Only information I can publicly share is included. No client identity, server names, user data, credentials, API keys, or private source code are published. No screenshots or live links are included.",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getCaseStudyUrl(slug: string): string {
  return `${SITE_URL}/projects/${slug}`;
}
