import {
  Briefcase,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Youtube,
  type LucideIcon,
} from "lucide-react"
import {
  PROFILE_GROUPS,
  getVisibleProfiles,
  type ProfileGroupId,
  type ProfileId,
} from "@/lib/site"

const GROUP_ICONS: Record<ProfileGroupId, LucideIcon> = {
  professional: Briefcase,
  youtube: Youtube,
  social: Instagram,
}

const PROFILE_ICONS: Partial<Record<ProfileId, LucideIcon>> = {
  github: Github,
  linkedin: Linkedin,
  "youtube-official": Youtube,
  "youtube-dev": Youtube,
  "youtube-creatives": Youtube,
  instagram: Instagram,
}

export function OfficialProfiles() {
  return (
    <section
      id="profiles"
      aria-labelledby="profiles-heading"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950/50"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-medium uppercase tracking-wider text-gray-400 mb-3">
            Official profiles
          </p>
          <h2
            id="profiles-heading"
            className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          >
            Find Me Online
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Edwin Ng, known online as NotEdwin — connect or follow through these
            official profiles.
          </p>
        </div>

        <div className="space-y-12">
          {PROFILE_GROUPS.map((group) => {
            const profiles = getVisibleProfiles(group.id)
            if (profiles.length === 0) return null

            const GroupIcon = GROUP_ICONS[group.id]

            return (
              <div key={group.id}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-gray-800 rounded-lg">
                    <GroupIcon
                      className="h-5 w-5 text-white"
                      aria-hidden="true"
                      focusable="false"
                    />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white">
                    {group.title}
                  </h3>
                </div>
                <p className="text-gray-400 mb-6">{group.description}</p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {profiles.map((profile) => {
                    const ProfileIcon = PROFILE_ICONS[profile.id] ?? ExternalLink
                    const accessibleName = `${profile.label} — ${profile.handle}${profile.inactive ? " (inactive)" : ""} (opens in a new tab)`

                    return (
                      <li key={profile.id}>
                        <a
                          href={profile.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={accessibleName}
                          className="group flex h-full items-start gap-4 rounded-xl border border-gray-800 bg-gray-900/50 p-5 transition-colors hover:border-gray-600 hover:bg-gray-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                        >
                          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-gray-800 group-hover:bg-gray-700 transition-colors">
                            <ProfileIcon
                              className="h-5 w-5 text-white"
                              aria-hidden="true"
                              focusable="false"
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-semibold text-white break-words">
                              {profile.label}
                            </span>
                            <span className="block text-sm text-gray-300 break-words">
                              {profile.handle}
                            </span>
                            <span className="mt-2 block text-sm leading-relaxed text-gray-400 break-words">
                              {profile.description}
                              {profile.inactive ? " Inactive." : ""}
                            </span>
                          </span>
                          <ExternalLink
                            className="ml-auto h-4 w-4 flex-shrink-0 text-gray-500 group-hover:text-gray-300 transition-colors"
                            aria-hidden="true"
                            focusable="false"
                          />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
