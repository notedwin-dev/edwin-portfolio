import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PROFILE_GROUPS, getVisibleProfiles } from "@/lib/site"

const RESUME_HREF = "/Edwin-Ng-Resume.pdf"

const FOOTER_NAV = [
  { label: "Work", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Profiles", href: "/#profiles" },
  { label: "Contact", href: "/#contact" },
] as const

const footerLinkClass =
  "inline-flex min-h-11 items-center rounded-control text-[14px] text-white/65 transition-colors hover:text-white"

export function SiteFooter() {
  const currentYear = new Date().getFullYear()
  // Only confirmed, visible profiles. Hidden X and Reddit entries stay in
  // structured data and are never rendered here.
  const visibleProfiles = PROFILE_GROUPS.flatMap((group) =>
    getVisibleProfiles(group.id),
  )

  return (
    <footer
      data-site-footer
      data-ink-section
      className="border-t border-line-ink bg-ink text-white"
    >
      <div className="site-container py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.5fr)]">
          <div className="min-w-0 md:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Edwin Ng, home"
              className="-ml-2 inline-flex min-h-11 items-center rounded-control px-2 font-display text-[28px] font-normal leading-none tracking-[-0.02em] text-white transition-colors hover:text-accent-ink"
            >
              Edwin Ng
              <span aria-hidden="true" className="text-accent-ink">
                .
              </span>
            </Link>
            <p className="mt-3 text-[15px] leading-relaxed text-white/60">
              Known online as NotEdwin
            </p>
          </div>

          <nav
            aria-labelledby="footer-explore-heading"
            className="min-w-0"
          >
            <h2
              id="footer-explore-heading"
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55"
            >
              Explore
            </h2>
            <ul className="mt-2 flex flex-wrap gap-x-4">
              {FOOTER_NAV.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={RESUME_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  Résumé
                  <span className="sr-only"> (PDF, opens in new tab)</span>
                </a>
              </li>
            </ul>
          </nav>

          <nav
            id="footer-profiles"
            aria-labelledby="footer-elsewhere-heading"
            className="min-w-0 scroll-mt-24 lg:justify-self-end"
          >
            <h2
              id="footer-elsewhere-heading"
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55"
            >
              Elsewhere
            </h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-4">
              {visibleProfiles.map((profile) => (
                <li key={profile.id} className="min-w-0">
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-1 rounded-control text-[14px] text-white/65 transition-colors hover:text-white"
                  >
                    {profile.label}
                    <ArrowUpRight
                      className="h-3 w-3 shrink-0 text-white/40 transition-colors group-hover:text-accent-ink"
                      aria-hidden="true"
                    />
                    <span className="sr-only">
                      {profile.group === "youtube"
                        ? " YouTube channel"
                        : ""}{" "}
                      (opens in new tab)
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line-ink pt-6 text-[12px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Edwin Ng.</p>
          <p>Kuala Lumpur, Malaysia</p>
        </div>
      </div>
    </footer>
  )
}
