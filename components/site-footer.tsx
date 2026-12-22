import Link from "next/link"
import { getProfile } from "@/lib/site"

const RESUME_HREF = "/Edwin-Ng-Resume.pdf"

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const

// Only confirmed, visible profiles. Hidden X and Reddit entries stay in
// structured data and are never rendered here.
const EXTERNAL_PROFILES = [
  getProfile("github"),
  getProfile("linkedin"),
  getProfile("fiverr"),
  getProfile("youtube-official"),
  getProfile("youtube-dev"),
  getProfile("youtube-creatives"),
  getProfile("instagram"),
]

const footerLinkClass =
  "inline-flex min-h-11 min-w-11 items-center rounded-lg text-[15px] text-muted underline decoration-muted/80 decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer data-site-footer className="border-t border-line bg-canvas">
      <div className="site-container py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-12">
          <div className="min-w-0 md:col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label="Edwin Ng — home"
              className="-ml-2 inline-flex min-h-11 items-center rounded-lg px-2 text-[17px] font-semibold tracking-tight text-ink transition-colors hover:text-accent"
            >
              Edwin Ng
            </Link>
            <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-muted">
              Full-stack developer · Kuala Lumpur, Malaysia
            </p>
          </div>

          <nav
            aria-labelledby="footer-explore-heading"
            className="min-w-0 lg:col-span-3"
          >
            <h2
              id="footer-explore-heading"
              className="text-[13px] font-medium leading-relaxed text-muted"
            >
              Explore
            </h2>
            <ul className="mt-1 grid grid-cols-2 gap-x-4 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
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
            aria-labelledby="footer-elsewhere-heading"
            className="min-w-0 lg:col-span-5"
          >
            <h2
              id="footer-elsewhere-heading"
              className="text-[13px] font-medium leading-relaxed text-muted"
            >
              Elsewhere
            </h2>
            <ul className="mt-1 grid grid-cols-2 gap-x-4 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-2">
              {EXTERNAL_PROFILES.map((profile) => (
                <li key={profile.id} className="min-w-0">
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${footerLinkClass} break-words`}
                  >
                    {profile.label}
                    <span className="sr-only">
                      {profile.group === "youtube" ? " YouTube channel" : ""}{" "}
                      (opens in new tab)
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Edwin Ng.</p>
          <p>Built with Next.js and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
