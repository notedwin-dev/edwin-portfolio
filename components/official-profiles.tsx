import { ArrowUpRight } from "lucide-react"
import { PROFILE_GROUPS, getVisibleProfiles } from "@/lib/site"

export function OfficialProfiles() {
  return (
    <section
      id="profiles"
      aria-labelledby="profiles-heading"
      className="border-b border-line"
    >
      <div className="site-container py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <h2
              id="profiles-heading"
              className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              Channels
            </h2>
            <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted">
              Official profiles for work, music, coding and creative projects.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-9">
            <div className="divide-y divide-line border-t border-line">
              {PROFILE_GROUPS.map((group) => {
                const profiles = getVisibleProfiles(group.id)
                if (profiles.length === 0) return null

                return (
                  <div
                    key={group.id}
                    className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-3">
                      <h3 className="text-[15px] font-semibold text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
                        {group.description}
                      </p>
                    </div>

                    <ul className="grid min-w-0 grid-cols-1 gap-x-6 sm:col-span-9 sm:grid-cols-2">
                      {profiles.map((profile) => (
                        <li key={profile.id} className="min-w-0">
                          <a
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex min-h-11 items-start justify-between gap-3 rounded-lg py-2.5 transition-colors"
                          >
                            <span className="min-w-0">
                              <span className="flex flex-wrap items-baseline gap-x-2">
                                <span className="text-[15px] font-medium text-ink transition-colors group-hover:text-accent">
                                  {profile.label}
                                </span>
                                <span className="break-words text-[13px] text-muted">
                                  {profile.handle}
                                </span>
                              </span>
                              <span className="mt-0.5 block text-sm leading-relaxed text-muted">
                                {profile.description}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                              aria-hidden="true"
                            />
                            <span className="sr-only"> (opens in new tab)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
