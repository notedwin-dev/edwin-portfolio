export const SITE_URL = "https://notedwin.dev";

export const GITHUB_PROFILE_URL = "https://github.com/notedwin-dev";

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

export interface ContentSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  items?: ContentItem[];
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
  statusTone: "private" | "archived";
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
    slug: "sudu-ai",
    name: "SuDu.AI",
    category: "Professional work",
    title: "SuDu.AI — AI-powered ERP case study",
    summary:
      "Full-stack contributions to SuDu.AI, an AI-powered ERP system integrated with SQL Accounting Software, across part-time, internship, and contract roles at SuDu AI (formerly A Serious Company).",
    metaTitle: "SuDu.AI Case Study — Full Stack ERP Development | Edwin Ng",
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
        items: [
          {
            title: "Vue.js frontend and Progressive Web App",
            body: "Frontend work spanned a Vue.js application built with Bootstrap early on and TailwindCSS, plus a PWA version delivered with the UI/UX designer and business analyst.",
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
    related: ["miss-valentina"],
    sources: [
      "Edwin Ng's public resume (public/Edwin-Ng-Resume.pdf)",
      "Current portfolio site copy (experience and projects sections)",
      "Public product site https://sudu.ai, checked for availability only",
    ],
    disclosure:
      "Only information Edwin can publicly share is included. No company source code, internal URLs, credentials, customer data, or confidential architecture details are published. Metrics are reproduced from Edwin's public resume and are not independent audit results.",
  },
  {
    slug: "miss-valentina",
    name: "Miss Valentina",
    category: "Archived case study",
    title: "Miss Valentina — Discord bot case study (archived)",
    summary:
      "A roleplay-focused Discord bot built and maintained as a freelance project, rebuilt from Python to Node.js with 120+ commands, Gemini AI personas, Lovense API integration, and cross-server features.",
    metaTitle:
      "Miss Valentina Discord Bot Case Study — Archived | Edwin Ng",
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
    related: ["sudu-ai"],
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
