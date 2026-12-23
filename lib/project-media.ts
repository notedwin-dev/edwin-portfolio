/**
 * Canonical media manifest for portfolio project cards and case studies.
 *
 * Assets are copied into `public/images/projects/<key>/` when the real
 * screenshots are ready. Keep dimensions, alt text, captions, and provenance
 * accurate to the actual asset; do not imply a demo is live when it is
 * archived, offline, private, or self-hosted.
 */

export const PROJECT_MEDIA_KEYS = [
  "zenfinance",
  "aimis",
  "sudu-ai",
  "miss-valentina",
  "devoverflow",
  "apspace",
] as const

export type ProjectMediaKey = (typeof PROJECT_MEDIA_KEYS)[number]

/**
 * Runtime guard for persisted or route-derived keys. Use this instead of
 * casting strings with `as ProjectMediaKey`.
 */
export function isProjectMediaKey(value: string): value is ProjectMediaKey {
  return (PROJECT_MEDIA_KEYS as readonly string[]).includes(value)
}

export type ProjectMediaKind = "screenshot" | "legacy" | "illustration"

export interface ProjectMediaAsset {
  /** Root-relative public path, e.g. `/images/projects/aimis/cover-dashboard.webp`. */
  src: string
  width: number
  height: number
  /** Describes the visible content of the asset, not just the project name. */
  alt: string
  /** Truthful, visible caption shown below the quiet frame. */
  caption: string
  /** Optional attribution line for assets that came from elsewhere. */
  credit?: string
  kind: ProjectMediaKind
  /** How the image fills its frame. Defaults to `cover` in ProjectMedia. */
  fit?: "cover" | "contain"
  /** CSS `object-position` focal point, e.g. `top` or `50% 20%`. */
  position?: string
}

export interface ProjectMediaVideo {
  /** Root-relative public path to the video, e.g. `/images/projects/sudu-ai/clip.webm`. */
  src: string
  /** Root-relative public path to the poster still shown before playback. */
  poster: string
  width: number
  height: number
  /** Clip duration in seconds, kept accurate to the file. */
  durationSeconds: number
  type: "video/webm"
  /** Describes the visible content of the clip, not just the project name. */
  alt: string
  /** Truthful, visible caption shown below the quiet frame. */
  caption: string
  /** Optional attribution line for clips that came from elsewhere. */
  credit?: string
}

export interface ProjectMediaSet {
  cover: ProjectMediaAsset
  gallery?: ProjectMediaAsset[]
  video?: ProjectMediaVideo
}

export const PROJECT_MEDIA: Record<ProjectMediaKey, ProjectMediaSet> = {
  zenfinance: {
    cover: {
      src: "/images/projects/zenfinance/cover-live.webp",
      width: 1440,
      height: 900,
      alt: "ZenFinance dashboard in my live account showing account names, logos and type labels, with monetary numbers masked by solid black bars and the RM and MYR currency labels left visible. The sidebar shows Dashboard, Transactions, Goals & Pots, My Assets and Profile, with Privacy Mode off.",
      caption:
        "ZenFinance dashboard in my live account with account names visible and monetary numbers masked with solid black bars (finance.notedwin.dev), December 2026.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
    gallery: [
      {
        src: "/images/projects/zenfinance/gallery-assets-live.webp",
        width: 1440,
        height: 900,
        alt: "ZenFinance My Assets page with a grid of account cards showing logos, account names and type labels. Monetary numbers are masked with solid black bars while the RM currency labels, trend percentages, page heading and sidebar navigation remain visible.",
        caption:
          "ZenFinance My Assets page in my live account with account names visible and monetary numbers masked with solid black bars (finance.notedwin.dev), December 2026.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
      {
        src: "/images/projects/zenfinance/gallery-goals-live.webp",
        width: 1440,
        height: 900,
        alt: "ZenFinance Limits and Goals page with the Financial Goals tab selected and two goal cards showing goal names, linked accounts and progress. Monetary numbers are masked with solid black bars while the MYR currency labels and progress percentages remain visible.",
        caption:
          "ZenFinance Financial Goals view in my live account with goal names visible and monetary numbers masked with solid black bars (finance.notedwin.dev), December 2026.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
      {
        src: "/images/projects/zenfinance/gallery-landing.webp",
        width: 1440,
        height: 900,
        alt: "ZenFinance public landing hero with the headline 'Your Finance. Your Data. Your Sovereignty.', a Start Tracking Free button, and a purple geometric network illustration on a black background.",
        caption:
          "ZenFinance public landing page (finance.notedwin.dev), December 2026.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
    ],
  },
  aimis: {
    cover: {
      src: "/images/projects/aimis/cover-dashboard.webp",
      width: 1440,
      height: 900,
      alt: "AIMIS app candidate dashboard in the Dev Candidate demo account showing completed and evaluated interview counts, an average score of 2.6 out of 5, recent scores and upcoming interviews.",
      caption:
        "AIMIS app dashboard from the Dev Candidate demo account, captured in December 2026.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
    gallery: [
      {
        src: "/images/projects/aimis/gallery-feedback.webp",
        width: 1440,
        height: 900,
        alt: "AIMIS app feedback report in the Dev Candidate demo account showing an overall score of 2.95 out of 5, strengths, areas to improve and feedback for each answer.",
        caption:
          "AIMIS app feedback report from the Dev Candidate demo account, captured in December 2026.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
      {
        src: "/images/projects/aimis/gallery-configuration.webp",
        width: 1440,
        height: 900,
        alt: "AIMIS app AI provider configuration page in the Dev Candidate demo account showing the Google provider marked Validated, a saved model selection and a write-only key field.",
        caption:
          "AIMIS app provider configuration from the Dev Candidate demo account, captured in December 2026.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
      {
        src: "/images/projects/aimis/gallery-profile.webp",
        width: 1440,
        height: 900,
        alt: "AIMIS app candidate profile page in the Dev Candidate demo account showing the profile visibility control, display name, headline and target role fields.",
        caption:
          "AIMIS app candidate profile from the Dev Candidate demo account, captured in December 2026.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
    ],
  },
  "sudu-ai": {
    cover: {
      src: "/images/projects/sudu-ai/cover-general-report.webp",
      width: 1440,
      height: 900,
      alt: "SuDu.AI ERP system dashboard in a local demo state showing the General Report overview, sidebar modules, a custom date range of 18 Dec 2024 to 18 Jan 2025, and summary cards for 41k products sold, 36k products shipped, and 3.7k orders processed.",
      caption:
        "SuDu.AI ERP system dashboard (General Report) from a sanitized local demo capture with December 2024 dates. This is demo/template data, not live customer data.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
    gallery: [
      {
        src: "/images/projects/sudu-ai/gallery-form-page-2024.webp",
        width: 1440,
        height: 900,
        alt: "SuDu.AI New Job Order form in a local demo state with the standardized ERP system layout, Created Date and Start/End Date of 2024-12-18, two-column fields, Production and Materials tabs, and Cancel and Save actions.",
        caption:
          "New Job Order form using the standardized ERP system form layout, from a sanitized local demo capture with December 2024 dates.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
      {
        src: "/images/projects/sudu-ai/gallery-form-layout-create-2024.webp",
        width: 1440,
        height: 900,
        alt: "SuDu.AI Add User create form in a local demo state with a title and status row, Created Date and Last Modified Date of 2024-12-18, two-column fields, an empty User Roles table, and Cancel and Save actions.",
        caption:
          "Create form using the reusable form layout, from a sanitized local demo capture with December 2024 dates.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
    ],
    video: {
      src: "/images/projects/sudu-ai/sidebar-prototype-july-2024.webm",
      poster:
        "/images/projects/sudu-ai/sidebar-prototype-july-2024-poster.webp",
      width: 352,
      height: 1168,
      durationSeconds: 4.633,
      type: "video/webm",
      alt: "Early July 2024 SuDu.AI sidebar prototype showing expanded Procurement, Production, and Sales & Distribution sections in turn, with the active header highlighted in teal.",
      caption: "Early sidebar prototype · July 2024.",
    },
  },
  "miss-valentina": {
    cover: {
      src: "/images/projects/miss-valentina/cover.webp",
      width: 1600,
      height: 1000,
      alt: "Neutral dark navy GitBook documentation card with a grid background, the project name 'Miss Valentina', and the word 'Welcome'.",
      caption:
        "Legacy Miss Valentina documentation card. The project is archived and offline, so this is not a live app screen.",
      kind: "legacy",
      fit: "cover",
      position: "center",
    },
  },
  devoverflow: {
    cover: {
      src: "/images/projects/devoverflow/cover.webp",
      width: 1440,
      height: 900,
      alt: "DevOverflow Tags page in light mode with a navigation sidebar, an All Tags heading above search and filter controls, and a right sidebar listing Top Questions and Popular Tags.",
      caption:
        "DevOverflow Tags page from the archived hosted demo, December 2026. The seeded demo data uses placeholder entries.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
  },
  apspace: {
    cover: {
      src: "/images/projects/apspace/cover-empty-rooms.webp",
      width: 1600,
      height: 1000,
      alt: "Discord message showing Edwin using the /timetable empty-rooms command and the ApSpace bot replying with 'Empty Rooms from 14:30 to 16:30 on Thu Jun 12 2025', 'Found 37 empty rooms available', and room lists grouped by block and floor, enlarged on a dark presentation card.",
      caption:
        "ApSpace Discord bot answering /timetable empty-rooms (public repository README screenshot; June 2025 timetable data, not live availability). The reply is cropped after the Block E room lists and enlarged 1.9x on a dark background.",
      credit:
        "Screenshot from the public ApSpace-Discord-Bot repository by Edwin Ng (notedwin-dev).",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
    gallery: [
      {
        src: "/images/projects/apspace/gallery-room-schedule.webp",
        width: 1600,
        height: 1000,
        alt: "Discord message showing Edwin using the /timetable room command for Auditorium 2 and the ApSpace bot replying with 'Schedule for Room Auditorium 2 on Tue Jun 10 2025', listing four classes with module codes, names, times and dates, enlarged on a dark presentation card.",
        caption:
          "ApSpace Discord bot answering /timetable room for Auditorium 2 (public repository README screenshot; June 2025 timetable data, not live availability). The message is cropped and enlarged 2x on a dark background.",
        credit:
          "Screenshot from the public ApSpace-Discord-Bot repository by Edwin Ng (notedwin-dev).",
        kind: "screenshot",
        fit: "cover",
        position: "center",
      },
    ],
  },
}

export function getProjectMedia(key: ProjectMediaKey): ProjectMediaSet {
  const media = PROJECT_MEDIA[key]
  if (!media) {
    throw new Error(`Unknown project media key: ${key}`)
  }
  return media
}
