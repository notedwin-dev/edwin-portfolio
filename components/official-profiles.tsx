import { ArrowUpRight } from "lucide-react"
import { PROFILE_GROUPS, getVisibleProfiles } from "@/lib/site"

export function OfficialProfiles() {
  return (
    <section
      id="profiles"
      aria-labelledby="profiles-heading"
      className="scroll-mt-24 border-b border-line bg-canvas"
    >
      <div className="site-container py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              05 / Profiles
            </p>
            <h2
              id="profiles-heading"
              className="mt-4 text-[clamp(2.5rem,4.6vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink"
            >
              Official profiles
            </h2>
            <p className="mt-5 max-w-[34ch] text-[16px] leading-[1.7] text-muted">
              Official accounts for work, music, coding and creative projects.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <div className="divide-y divide-line border-t border-line">
              {PROFILE_GROUPS.map((group) => {
                const profiles = getVisibleProfiles(group.id)
                if (profiles.length === 0) return null

                return (
                  <div
                    key={group.id}
                    className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:gap-6 lg:py-7"
                  >
                    <div className="min-w-0 sm:col-span-3">
                      <h3 className="text-[15px] font-medium leading-snug text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">
                        {group.description}
                      </p>
                    </div>

                    <ul className="grid min-w-0 grid-cols-1 gap-x-6 gap-y-1 sm:col-span-9 sm:grid-cols-2">
                      {profiles.map((profile) => (
                        <li key={profile.id} className="min-w-0">
                          <a
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex min-h-11 items-start justify-between gap-3 rounded-control py-2 transition-colors"
                          >
                            <span className="min-w-0">
                              <span className="flex flex-wrap items-baseline gap-x-2">
                                <span className="text-[15px] font-medium text-ink transition-colors group-hover:text-accent">
                                  {profile.label}
                                </span>{" "}
                                <span className="break-words text-[13px] text-muted">
                                  {profile.handle}
                                </span>
                              </span>{" "}
                              <span className="mt-0.5 block text-[14px] leading-relaxed text-muted">
                                {profile.description}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                              aria-hidden="true"
                            />
                            <span className="sr-only">
                              {" "}
                              (opens in new tab)
                            </span>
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
