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
        "Edwin started ZenFinance in January 2026 to solve a personal spending-visibility problem and has continued maintaining and hardening it through 2026. The product goal is straightforward: make monthly spending visible enough to inform decisions while keeping ownership of the underlying records with the user.",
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
        "ZenFinance is a solo independent project. The split below separates what Edwin designed and built from the third-party platforms and boundaries the product depends on.",
      individual: {
        label: "Edwin's individual contributions",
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
          "The original motivation was behavioural, not technical. Edwin was spending money too quickly and did not know where it went. Not knowing how much he spent each month made it hard to judge what was actually available to save or invest — and that felt like the biggest bottleneck stopping his money from growing passively.",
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
        "Data created in the app belongs to the user and is stored locally and in their own Google Sheets/Drive. This case study contains no personal financial records, credentials, or API keys.",
      ],
    },
    related: ["sudu-ai", "miss-valentina"],
    sources: [
      "Public frontend repository: notedwin-dev/finance-tracker-app (README, landing page, Privacy Policy, Terms of Service, CHANGELOG, AGENTS.md, package.json, source, and tests)",
      "Public backend repository: notedwin-dev/finance-tracker-app-backend (README and Express OAuth source)",
      "Public commit history, including PR #29 (offline sync queue, Nov 2026) and PR #30 (transaction history layout, Nov 2026)",
      "Live application https://finance.notedwin.dev, checked for availability and metadata",
      "Owner interview with Edwin Ng (December 2026) for personal motivation and design intent",
    ],
    disclosure:
      "Written with direct input from Edwin Ng about his personal motivation. Technical details are grounded in the public frontend/backend repositories, changelog, commit history, and Privacy Policy as of December 2026. Personal outcome is presented as motivation and design intent only; no unmeasured savings or behaviour-change results are claimed. No personal financial data, credentials, or API keys are published.",
  },
  {
    slug: "sudu-ai",
    name: "SuDu.AI",
    category: "Professional work",
    title: "SuDu.AI — AI-powered ERP case study",
    summary:
      "Full-stack contributions to SuDu.AI, an AI-powered ERP system integrated with SQL Accounting Software, across part-time, internship, and contract roles at SuDu AI (formerly A Serious Company).",
    metaTitle:
      "SuDu.AI Case Study — Full Stack ERP Development | Edwin Ng (NotEdwin)",
    metaDescription:
      "Edwin Ng's work on SuDu.AI, an AI-powered ERP integrated with SQL Accounting Software — roles, backend refactor, performance work, and team context.",
    role: "Full Stack Developer — part-time, intern, then full-time contract",
    dates: "Apr 2024 – Feb 2025",
    location: "Kuala Lumpur, Malaysia",
    statusLabel: "Professional / company work — source private",
    statusDetail:
      "Delivered for SuDu AI (formerly A Serious Company). The product source code is company-owned and private.",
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
      "Listed across Edwin's resume roles. Redis appears in the stack listing; internal configuration and schema details are not public.",
    metrics: [
      {
        value: "20 modules",
        label: "Backend refactored from JavaScript to TypeScript with MVC (175 files)",
        attribution: "Individual contribution",
      },
      {
        value: "90%",
        label: "Reduction in page load time through caching and API optimisation",
        attribution: "Individual contribution, as reported on resume",
      },
      {
        value: "3s → 225ms",
        label: "Large API response accelerated through optimisation",
        attribution: "Individual contribution, as reported on resume",
      },
      {
        value: "227 bugs",
        label: "Resolved before the SuDu.AI v1 release",
        attribution: "Collaborative — with developers and QA",
      },
    ],
    links: [
      {
        label: "Official SuDu.AI product site",
        href: "https://sudu.ai",
        kind: "external",
        description: "External company website for product context only.",
      },
      {
        label: "Edwin's public resume (PDF)",
        href: "/Edwin-Ng-Resume.pdf",
        kind: "download",
        description: "Source for the roles, dates, and reported outcomes on this page.",
      },
    ],
    overview: {
      id: "overview",
      heading: "Overview & problem",
      paragraphs: [
        "SuDu.AI is an AI-powered ERP system integrated with SQL Accounting Software. The public project description on this site positions it around intelligent business-process insights, task automation, and demand prediction to improve efficiency and reduce costs.",
        "Edwin worked at SuDu AI (formerly A Serious Company) in Kuala Lumpur across three consecutive engagements: part-time, internship, and a full-time contract. During that time the product moved from an early prototype to a modular, production-ready v1 and then into work on SuDu.AI v2.",
      ],
      bullets: [
        "Problem addressed: turn an early prototype into a reliable, modular ERP integrated with SQL Accounting Software, then build v2 on a more maintainable typed backend with consistent team standards.",
        "Intended audience: businesses using ERP and accounting workflows, served through the company's product rather than a public demo.",
      ],
    },
    timeline: {
      heading: "Role & timeline",
      intro:
        "Three consecutive roles at SuDu AI (formerly A Serious Company), as listed on Edwin's resume.",
      entries: [
        {
          role: "Part Time Full Stack Web Developer",
          dates: "Apr 2024 – Jul 2024",
          location: "Kuala Lumpur, Malaysia",
          points: [
            "Developed and deployed the frontend using Vue.js and Bootstrap.",
            "Implemented backend services with Node.js and Express.js for two core ERP modules.",
            "Worked closely with senior developers and business analysts to ensure system reliability and functional completeness.",
          ],
        },
        {
          role: "Full Stack Web Developer — Intern",
          dates: "Jul 2024 – Oct 2024",
          location: "Kuala Lumpur, Malaysia",
          points: [
            "Participated in migrating the prototype to production-ready SuDu.AI v1, a standard modularised ERP system.",
            "Collaborated with developers and a QA tester to resolve 227 bugs before the v1 release.",
            "Led 1 of 3 teams, recognised for strong technical performance and leadership potential.",
            "Implemented a caching system and optimised API calls, reducing page load time by 90% and accelerating a large API response from 3s to 225ms.",
            "Developed the Progressive Web App (PWA) version in collaboration with the UI/UX designer and business analyst.",
          ],
        },
        {
          role: "Full Stack Developer — Full Time Contract",
          dates: "Oct 2024 – Feb 2025",
          location: "Kuala Lumpur, Malaysia",
          points: [
            "Led 1 of 3 development teams building SuDu.AI v2, an AI-powered ERP integrated with SQL Accounting Software.",
            "Refactored 20 backend modules (175 files) from JavaScript to TypeScript using MVC architecture to improve maintainability, code structure, and performance.",
            "Collaborated with product and business teams to evaluate feature feasibility, design database schemas, and define scalable system architecture.",
            "Established coding standards and mentored interns and junior developers, with the resume reporting a 20% increase in team productivity.",
          ],
        },
      ],
    },
    contributions: {
      heading: "Individual contributions vs team context",
      intro:
        "The resume describes both hands-on delivery and team leadership. They are separated here so the scope of Edwin's work is clear.",
      individual: {
        label: "Edwin's individual contributions",
        items: [
          "Delivered frontend work in Vue.js (with Bootstrap early on) and backend services in Node.js and Express.js for two core ERP modules in the part-time role.",
          "Built a caching system and optimised API calls, reducing page load time by 90% and a large API response from 3s to 225ms.",
          "Built a reusable Vue form-page layout for create, edit, and view forms across ERP modules, standardising headers, status controls, tables, tabs, content slots, and action buttons so form spacing and styling stayed consistent.",
          "Ran a workshop to teach the team how to use the reusable form-page layout to create new form pages quickly.",
          "Refactored 20 backend modules (175 files) from JavaScript to TypeScript using MVC architecture.",
          "Developed the PWA version together with the UI/UX designer and business analyst.",
          "Established coding standards and mentored interns and junior developers.",
          "Contributed to feature feasibility reviews, database schema design, and system architecture discussions.",
        ],
      },
      team: {
        label: "Team & company context",
        items: [
          "Led 1 of 3 development teams on SuDu.AI v2, and led 1 of 3 teams during the v1 internship where Edwin was recognised for strong technical performance and leadership potential.",
          "The 227 bug fixes before the v1 release were completed collaboratively with developers and a QA tester.",
          "Product direction and business requirements were owned by the company and shaped with product, business, and senior stakeholders.",
          "SuDu AI (formerly A Serious Company) owns the SuDu.AI product and its source code; the codebase is private and not linked here.",
          "The 20% team productivity increase is reported as a team-level outcome on the resume and is not an independently audited figure.",
        ],
      },
    },
    sections: [
      {
        id: "architecture",
        heading: "Architecture & integrations",
        paragraphs: [
          "The product is a modular ERP integrated with SQL Accounting Software. Publicly shareable details cover Edwin's application-layer work and the listed tooling; internal company design and integration configuration are intentionally omitted.",
        ],
        architectureFlow: {
          summary:
            "A modular ERP architecture: a Vue.js PWA front end talks to a TypeScript Express.js MVC API backed by PostgreSQL through Prisma, with Redis caching, SQL Accounting integration, and Docker-based deployment on AWS.",
          layers: [
            {
              label: "Client",
              nodes: [
                {
                  title: "Vue.js front end & PWA",
                  description:
                    "Application interface built with Vue.js, TailwindCSS and Bootstrap, plus an installable Progressive Web App version.",
                },
              ],
            },
            {
              label: "Application",
              nodes: [
                {
                  title: "Node.js + Express.js API",
                  description:
                    "REST API organised with a TypeScript MVC structure across 20 refactored backend modules (175 files).",
                  items: [
                    "Caching layer for page and API performance",
                    "Core ERP modules delivered across the roles",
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
                    "Relational data layer for the ERP's business records, designed with the product and business teams.",
                },
                {
                  title: "SQL Accounting Software",
                  description:
                    "External accounting integration described as part of the AI-powered ERP. Implementation details remain company-confidential.",
                },
              ],
            },
            {
              label: "Infrastructure",
              nodes: [
                {
                  title: "Docker on AWS Lightsail",
                  description:
                    "Containerised deployment footprint listed across the roles, with AWS S3 for object storage and Git for version control.",
                },
              ],
            },
          ],
          notes: [
            "Edwin's work spanned the front end, Express.js modules, caching/API optimisation and the TypeScript MVC refactor across three roles.",
            "Internal schemas, deployment topology, credentials and integration configuration are confidential and intentionally omitted.",
          ],
        },
        items: [
          {
            title: "Vue.js frontend and Progressive Web App",
            body: "Frontend work spanned a Vue.js application built with Bootstrap early on and TailwindCSS, plus a PWA version delivered with the UI/UX designer and business analyst.",
          },
          {
            title: "Reusable Vue form-page layout",
            body: "Edwin built a shared Vue form-page layout component for create, edit, and view form pages across the ERP. It provided standard page titles, status controls, content slots, optional tables and tabs, and save/cancel actions so form pages shared consistent spacing and styling. The component also included built-in usage guidance for the team.",
          },
          {
            title: "Express.js API and modular backend",
            body: "Backend services were built with Node.js and Express.js. Edwin implemented two core ERP modules during the part-time engagement and later refactored 20 backend modules (175 files) into TypeScript using an MVC structure.",
          },
          {
            title: "Data layer and infrastructure",
            body: "The resume lists Prisma ORM, PostgreSQL, Redis, Docker, AWS Lightsail, AWS S3, and Git across the roles. Internal schemas, deployment topology, and credentials are not public.",
          },
          {
            title: "SQL Accounting Software integration",
            body: "SuDu.AI is described as an AI-powered ERP integrated with SQL Accounting Software. How that integration is implemented is company-confidential and is not detailed here.",
          },
        ],
      },
      {
        id: "decisions",
        heading: "Key decisions & challenges",
        items: [
          {
            title: "Moving a JavaScript backend to TypeScript with MVC",
            body: "The v2 work included refactoring 20 backend modules (175 files) from JavaScript to TypeScript using MVC architecture, aimed at improving maintainability, code structure, and performance. It also created a clearer foundation for shared coding standards across teams.",
          },
          {
            title: "Turning a prototype into production-ready v1",
            body: "The internship focused on moving the prototype to a production-ready, modularised ERP. Resolving 227 bugs with developers and a QA tester was part of stabilising the product before the v1 release.",
          },
          {
            title: "Standardising form pages with a reusable Vue layout",
            body: "Form pages across ERP modules had drifted in spacing and styling. Edwin built a reusable Vue form-page layout to give create, edit, and view forms one consistent structure — titles, status controls, tables and tabs, content slots, and action buttons — and ran a workshop so the team could quickly assemble new form pages with standard styling instead of re-implementing layout details each time.",
          },
          {
            title: "Caching and API response performance",
            body: "Implementing a caching system and optimising API calls reduced page load time by 90% and accelerated a large API response from 3 seconds to 225ms, according to the resume. The underlying dataset and benchmark setup are not disclosed publicly.",
          },
          {
            title: "Aligning three teams on standards",
            body: "As one of three team leads, Edwin established coding standards and mentored interns and junior developers while working with product and business teams on feasibility, schemas, and architecture.",
          },
        ],
      },
      {
        id: "outcomes",
        heading: "Outcome & evidence",
        paragraphs: [
          "The outcomes below are reproduced from Edwin's public resume as a record of the work. Raw benchmarks, customer data, and the private codebase are not published.",
        ],
        bullets: [
          "SuDu.AI v1 moved from prototype to production-ready, with 227 bugs resolved before release.",
          "Page load time reduced by 90% and a large API response accelerated from 3s to 225ms through caching and API optimisation.",
          "20 backend modules (175 files) refactored from JavaScript to TypeScript using MVC architecture.",
          "A PWA version was delivered collaboratively, and coding standards plus mentoring supported a reported 20% team productivity increase.",
        ],
        note: "Evidence available on request is limited to what the company permits; this page does not publish internal code, customer data, or internal URLs.",
      },
      {
        id: "lessons",
        heading: "Lessons learned",
        bullets: [
          "A typed MVC backend and shared coding standards make a multi-team ERP codebase easier to maintain and extend.",
          "Reusable layout primitives plus a short workshop spread consistency faster than style rules alone: a shared Vue form-page component fixed spacing drift and made new ERP form pages quicker to build.",
          "Performance work benefits from targeted measurement: caching and API-call optimisation moved two clearly identified bottlenecks.",
          "Shipping production-ready ERP features depended on close collaboration with business analysts, QA, product teams, UI/UX, and senior developers.",
          "Leading a team and mentoring juniors requires clarity on standards and feasibility, not only code delivery.",
        ],
      },
    ],
    status: {
      id: "status",
      heading: "Current status",
      paragraphs: [
        "SuDu.AI is professional work delivered for SuDu AI (formerly A Serious Company). The source code is private and cannot be shared or linked publicly.",
        "The official product site is linked for product context. It is an external company website, not an Edwin-owned repository or demo.",
      ],
    },
    related: ["zenfinance", "miss-valentina"],
    sources: [
      "Edwin Ng's public resume (public/Edwin-Ng-Resume.pdf)",
      "Current portfolio site copy (experience and projects sections)",
      "Public product site https://sudu.ai, checked for availability only",
    ],
    disclosure:
      "Only information Edwin can publicly share is included. No company source code, internal filenames or URLs, credentials, customer data, or confidential architecture details are published. The reusable form-page layout and workshop are described at a high level only. Metrics are reproduced from Edwin's public resume and are not independent audit results.",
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
        label: "Edwin's public resume (PDF)",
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
        "Edwin worked on it as a freelance developer from February 2024 to March 2026. The codebase was rebuilt from Python to Node.js, and the bot grew from 1,012 to 2,887+ servers during the project's history.",
      ],
      bullets: [
        "Intended users: specialised Discord communities that wanted configurable roleplay features, AI personas, interactive commands, and cross-server experiences.",
        "Problem addressed: replace a Python codebase with a more scalable Node.js bot, expand the capabilities to 120+ commands, and add advanced integrations while keeping consent and safety controls in the interaction model.",
      ],
    },
    contributions: {
      heading: "Individual contributions vs engagement context",
      intro:
        "Edwin worked as a freelance developer on this project. The scope below is limited to what can be shared publicly.",
      individual: {
        label: "Edwin's individual contributions",
        items: [
          "Architected and rebuilt the bot, migrating the codebase from Python to Node.js with 120+ commands to improve performance and scalability.",
          "Integrated Google Gemini AI for customizable, persona-based conversations, including group chat and user-uploaded prompt text files.",
          "Developed a real-time Lovense API integration enabling remote device control through secure, consent-based slash commands.",
          "Built \"Vibepool\", a cross-server synchronisation feature supporting anonymous participation and centralised remote control across Discord communities.",
          "Developed the command and interactive feature set described publicly as an advanced command system with moderation and community features.",
          "Scaled adoption through strategic partnerships and community engagement, growing the bot from 1,012 to 2,887+ servers according to the resume.",
        ],
      },
      team: {
        label: "Engagement context & boundaries",
        items: [
          "Freelance engagement: Edwin handled the migration, AI, hardware, and cross-server development described on this page.",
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
          "Historical results reported on Edwin's public resume:",
        ],
        bullets: [
          "120+ commands supported after the Node.js rebuild.",
          "Server adoption grew from 1,012 to 2,887+ servers, reported as 185% adoption growth.",
          "Shipped Gemini persona conversations (including group chat and uploaded prompt files), consent-based Lovense slash-command control, and Vibepool cross-server synchronisation.",
          "The bot held verified Discord bot status according to the portfolio's project copy.",
        ],
        note: "These are historical figures and features. The bot is offline now, so the figures do not represent current server counts or live functionality. No screenshots or live evidence are published.",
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
        "The source repository is private. There is no public repository, live invite, OAuth demo, or interactive demo available for this project, and none is linked here.",
        "This case study documents historical work and technical decisions only; it does not advertise a working service.",
      ],
    },
    related: ["zenfinance", "sudu-ai"],
    sources: [
      "Edwin Ng's public resume (public/Edwin-Ng-Resume.pdf)",
      "Current portfolio site copy (projects section)",
    ],
    disclosure:
      "Only information Edwin can publicly share is included. No client identity, server names, user data, credentials, API keys, or private source code are published. No screenshots or live links are included.",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getCaseStudyUrl(slug: string): string {
  return `${SITE_URL}/projects/${slug}`;
}
