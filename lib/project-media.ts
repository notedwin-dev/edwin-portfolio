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
  /** Root-relative public path, e.g. `/images/projects/aimis/cover.webp`. */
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

export interface ProjectMediaSet {
  cover: ProjectMediaAsset
  gallery?: ProjectMediaAsset[]
}

export const PROJECT_MEDIA: Record<ProjectMediaKey, ProjectMediaSet> = {
  zenfinance: {
    cover: {
      src: "/images/projects/zenfinance/cover.webp",
      width: 1440,
      height: 900,
      alt: "ZenFinance dashboard in local-only mode with a welcome header, a total balance of RM 0.00, an empty My Assets area, and Local Only Mode and Privacy Mode controls in the sidebar.",
      caption:
        "ZenFinance dashboard in local-only mode with empty demo data (finance.notedwin.dev), December 2026.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
    gallery: [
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
      src: "/images/projects/aimis/cover.webp",
      width: 1440,
      height: 900,
      alt: "AIMIS public landing page with a centered card reading 'The green room for your next interview.' beside an illustration of a robot at a laptop.",
      caption: "AIMIS public landing page (aimis.notedwin.dev), December 2026.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
    gallery: [
      {
        src: "/images/projects/aimis/gallery-illustration.webp",
        width: 1600,
        height: 1000,
        alt: "Official AIMIS illustration of a white-and-orange robot behind a laptop, surrounded by floating CSS, PHP, HTML, and JS badges on an off-white background.",
        caption: "Official AIMIS illustration from the public repository.",
        kind: "illustration",
        fit: "cover",
        position: "center",
      },
    ],
  },
  "sudu-ai": {
    cover: {
      src: "/images/projects/sudu-ai/cover.webp",
      width: 1440,
      height: 900,
      alt: "SuDu.AI ERP dashboard showing a General Report overview, sidebar modules, and summary cards for products sold, products shipped, and orders processed.",
      caption: "SuDu.AI ERP dashboard (General Report). Demo/template data.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
    gallery: [
      {
        src: "/images/projects/sudu-ai/gallery-form-page.webp",
        width: 1440,
        height: 900,
        alt: "SuDu.AI New Job Order form with the standardized ERP layout, two-column fields, Production and Materials tabs, and Cancel and Save actions.",
        caption:
          "New Job Order form using the standardized ERP form layout.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
      {
        src: "/images/projects/sudu-ai/gallery-form-layout-create.webp",
        width: 1440,
        height: 900,
        alt: "SuDu.AI Add User create form with a title and status row, two-column fields, an empty User Roles table, and Cancel and Save actions.",
        caption:
          "Create form built with the reusable FormPageLayout component.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
    ],
  },
  "miss-valentina": {
    cover: {
      src: "/images/projects/miss-valentina/cover.webp",
      width: 1600,
      height: 1000,
      alt: "Neutral dark navy GitBook documentation card with a grid background, the project name 'Miss Valentina', and the word 'Welcome'.",
      caption:
        "Legacy Miss Valentina GitBook documentation card. Archived, offline project; not a live app screen.",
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
        "DevOverflow Tags page from the archived hosted demo, December 2026. Seeded demo data uses placeholder entries.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
  },
  apspace: {
    cover: {
      src: "/images/projects/apspace/cover.webp",
      width: 1600,
      height: 1000,
      alt: "Discord embed from the ApSpace bot replying to /timetable empty-rooms with an empty rooms list grouped by block and floor, centered on a dark background.",
      caption:
        "ApSpace Discord bot answering /timetable empty-rooms (public README screenshot, June 2025 timetable data).",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
  },
}

export function getProjectMedia(key: ProjectMediaKey): ProjectMediaSet {
  const media = PROJECT_MEDIA[key]
  if (!media) {
    throw new Error(`Unknown project media key: ${key}`)
  }
  return media
}
