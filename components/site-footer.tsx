import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { getProfile } from "@/lib/site";

const CONTACT_EMAIL = "hi@notedwin.dev";

const socialLinkClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gray-800 text-white transition-colors hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950";

const footerLinkClass =
  "-mx-2 inline-flex min-h-11 items-center rounded-md px-2 text-sm text-gray-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const github = getProfile("github");
  const linkedin = getProfile("linkedin");

  return (
    <footer className="border-t border-gray-800 bg-gray-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-12">
          <div className="max-w-sm space-y-3">
            <Link
              href="/"
              aria-label="Edwin Ng — home"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-md text-xl font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
            >
              <Image
                src="/images/logo.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded-full"
              />
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Edwin Ng
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Full-stack developer based in Kuala Lumpur, building scalable web
              applications and sharing selected case studies.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Edwin Ng on GitHub (opens in new tab)"
                className={socialLinkClass}
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Edwin Ng on LinkedIn (opens in new tab)"
                className={socialLinkClass}
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label={`Email Edwin Ng at ${CONTACT_EMAIL}`}
                className={socialLinkClass}
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="min-w-0">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
              Explore
            </p>
            <ul className="grid grid-cols-1 gap-x-8 xs:grid-cols-2">
              <li>
                <Link href="/" className={footerLinkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/projects" className={footerLinkClass}>
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/#experience" className={footerLinkClass}>
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/#contact" className={footerLinkClass}>
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="/Edwin-Ng-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  View resume (PDF)
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  GitHub profile
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-6 text-sm text-gray-400">
          © {currentYear} Edwin Ng. Built with Next.js and TailwindCSS.
        </div>
      </div>
    </footer>
  );
}
