export const SITE_URL = "https://notedwin.dev"
export const SITE_NAME = "Edwin Ng"
export const SITE_NAME_WITH_ALIAS = "Edwin Ng (NotEdwin)"
export const SITE_TITLE = "Edwin Ng (NotEdwin) — Full-Stack Web Developer"
export const SITE_DESCRIPTION =
  "Edwin Ng, known online as NotEdwin, is a self-taught full-stack web developer based in Kuala Lumpur, Malaysia, building modern web applications with TypeScript, Node.js, Next.js, and Vue.js."
export const PERSON_ID = `${SITE_URL}/#person`

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/images/profile.jpg`,
  width: 800,
  height: 800,
  alt: "Edwin Ng (NotEdwin), Full-Stack Web Developer",
} as const

export type ProfileGroupId = "professional" | "youtube" | "social"

export type ProfileId =
  | "github"
  | "linkedin"
  | "fiverr"
  | "youtube-official"
  | "youtube-dev"
  | "youtube-creatives"
  | "instagram"
  | "x"
  | "reddit"

export interface ProfileLink {
  id: ProfileId
  /** Readable display label for the profile. */
  label: string
  /** Public handle shown next to the label. */
  handle: string
  url: string
  group: ProfileGroupId
  description: string
  /** Whether the profile is rendered in the visible "Find me online" directory. */
  visible: boolean
  /** Whether the profile URL belongs in Person `sameAs` structured data. */
  sameAs: boolean
  /** True for confirmed profiles that are no longer active. */
  inactive?: boolean
}

export const PROFILE_GROUPS: readonly {
  id: ProfileGroupId
  title: string
  description: string
}[] = [
  {
    id: "professional",
    title: "Professional & Developer",
    description: "GitHub, LinkedIn, and Fiverr.",
  },
  {
    id: "youtube",
    title: "YouTube Channels",
    description: "Music, coding, and creative tutorials on YouTube.",
  },
  {
    id: "social",
    title: "Social",
    description: "Instagram.",
  },
]

/**
 * Single source of truth for every confirmed profile URL.
 * The visible directory and Person JSON-LD both read from this list so they
 * cannot drift apart. Reddit is included in `sameAs` only and is never
 * rendered publicly; the inactive X/Twitter profile is also `sameAs` only.
 */
export const PROFILES: readonly ProfileLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "notedwin-dev",
    url: "https://github.com/notedwin-dev",
    group: "professional",
    description: "Repositories and open-source code.",
    visible: true,
    sameAs: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Edwin Ng",
    url: "https://www.linkedin.com/in/edwin-ng2404",
    group: "professional",
    description: "Professional profile and experience.",
    visible: true,
    sameAs: true,
  },
  {
    id: "fiverr",
    label: "Fiverr",
    handle: "edwin_2004",
    url: "https://www.fiverr.com/edwin_2004",
    group: "professional",
    description: "Freelance services.",
    visible: true,
    sameAs: true,
  },
  {
    id: "youtube-official",
    label: "NotEdwinOfficial",
    handle: "@NotEdwinOfficial",
    url: "https://www.youtube.com/@NotEdwinOfficial",
    group: "youtube",
    description:
      "Music releases, artist updates, and official NotEdwin music videos.",
    visible: true,
    sameAs: true,
  },
  {
    id: "youtube-dev",
    label: "NotEdwinDev",
    handle: "@NotEdwinDev",
    url: "https://www.youtube.com/@NotEdwinDev",
    group: "youtube",
    description:
      "Coding tutorials, tech content, and side-project breakdowns / behind-the-scenes.",
    visible: true,
    sameAs: true,
  },
  {
    id: "youtube-creatives",
    label: "EdwinCreatives",
    handle: "@EdwinCreatives",
    url: "https://www.youtube.com/@EdwinCreatives",
    group: "youtube",
    description:
      "Smartphone photography tutorials, video-editing behind the scenes, and occasional vlogs.",
    visible: true,
    sameAs: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@edwin.nggggggggg",
    url: "https://www.instagram.com/edwin.nggggggggg/",
    group: "social",
    description: "Instagram profile.",
    visible: true,
    sameAs: true,
  },
  {
    id: "x",
    label: "X (Twitter)",
    handle: "@_Edwin_Ng_",
    url: "https://twitter.com/_Edwin_Ng_",
    group: "social",
    description: "Inactive X/Twitter profile.",
    visible: false,
    sameAs: true,
    inactive: true,
  },
  {
    id: "reddit",
    label: "Reddit",
    handle: "u/NotEdwinMusic",
    url: "https://www.reddit.com/user/NotEdwinMusic/",
    group: "social",
    description: "Reddit profile.",
    visible: false,
    sameAs: true,
  },
]

export function getProfile(id: ProfileId): ProfileLink {
  const profile = PROFILES.find((item) => item.id === id)
  if (!profile) {
    throw new Error(`Unknown profile id: ${id}`)
  }
  return profile
}

export function getVisibleProfiles(group: ProfileGroupId): ProfileLink[] {
  return PROFILES.filter((profile) => profile.visible && profile.group === group)
}

export const SAME_AS_URLS: readonly string[] = PROFILES.filter(
  (profile) => profile.sameAs,
).map((profile) => profile.url)

/**
 * Schema.org Person entity. Facts here mirror visible page copy and confirmed
 * profile URLs; do not add unsupported titles, employers, credentials, or metrics.
 */
export const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Edwin Ng",
  alternateName: ["NotEdwin", "Notedwin"],
  url: `${SITE_URL}/`,
  image: DEFAULT_OG_IMAGE.url,
  jobTitle: "Full-Stack Web Developer",
  description: SITE_DESCRIPTION,
  sameAs: SAME_AS_URLS,
} as const
