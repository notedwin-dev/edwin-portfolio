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
      width: 1600,
      height: 1000,
      alt: "ZenFinance personal finance dashboard showing its local offline empty state.",
      caption:
        "ZenFinance — local-first dashboard in its initial offline state with no accounts connected.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
    gallery: [
      {
        src: "/images/projects/zenfinance/gallery-landing.webp",
        width: 1600,
        height: 1000,
        alt: "ZenFinance public landing page introducing the privacy-first personal finance tracker.",
        caption: "ZenFinance public landing page.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
    ],
  },
  aimis: {
    cover: {
      src: "/images/projects/aimis/cover.webp",
      width: 1600,
      height: 1000,
      alt: "AIMIS public landing page introducing the AI mock interview simulator.",
      caption: "AIMIS public landing page.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
  },
  "sudu-ai": {
    cover: {
      src: "/images/projects/sudu-ai/cover.webp",
      width: 1600,
      height: 1000,
      alt: "SuDu.AI dashboard interface from the web application.",
      caption:
        "SuDu.AI dashboard interface from professional product work. Source code is private.",
      kind: "screenshot",
      fit: "cover",
      position: "top",
    },
    gallery: [
      {
        src: "/images/projects/sudu-ai/gallery-form-page.webp",
        width: 1600,
        height: 1000,
        alt: "SuDu.AI form page interface in the web application.",
        caption: "SuDu.AI form page interface.",
        kind: "screenshot",
        fit: "cover",
        position: "top",
      },
      {
        src: "/images/projects/sudu-ai/gallery-form-layout-create.webp",
        width: 1600,
        height: 1000,
        alt: "SuDu.AI interface for creating a custom form layout.",
        caption: "Creating a form layout in SuDu.AI.",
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
      alt: "Legacy Miss Valentina project card for the retired Discord bot, marked archived and offline.",
      caption:
        "Legacy Miss Valentina project card. The Discord bot is archived and offline, and its source is private.",
      kind: "legacy",
      fit: "contain",
      position: "center",
    },
  },
  devoverflow: {
    cover: {
      src: "/images/projects/devoverflow/cover.webp",
      width: 1600,
      height: 1000,
      alt: "DevOverflow question-and-answer interface from the archived project repository.",
      caption:
        "DevOverflow interface from the archived public repository. The hosted demo is unavailable.",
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
      alt: "ApSpace Discord Bot project preview from the public repository README.",
      caption:
        "ApSpace Discord Bot preview from the public repository README. There is no hosted demo.",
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
