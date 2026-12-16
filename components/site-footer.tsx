import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { GITHUB_PROFILE_URL } from "@/lib/case-studies";

const LINKEDIN_URL = "https://linkedin.com/in/edwin-ng2404";
const CONTACT_EMAIL = "hi@notedwin.dev";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800 bg-gray-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-3">
            <p className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Edwin Ng
            </p>
            <p className="text-sm leading-relaxed text-gray-400">
              Full-stack developer based in Kuala Lumpur, building scalable web
              applications and sharing selected case studies.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Edwin Ng on GitHub (opens in new tab)"
                className="rounded-lg bg-gray-800 p-2.5 text-white transition-colors hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Edwin Ng on LinkedIn (opens in new tab)"
                className="rounded-lg bg-gray-800 p-2.5 text-white transition-colors hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label={`Email Edwin Ng at ${CONTACT_EMAIL}`}
                className="rounded-lg bg-gray-800 p-2.5 text-white transition-colors hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
            <Link
              href="/"
              className="text-gray-400 transition-colors hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="text-gray-400 transition-colors hover:text-white"
            >
              Projects &amp; case studies
            </Link>
            <Link
              href="/#experience"
              className="text-gray-400 transition-colors hover:text-white"
            >
              Experience
            </Link>
            <Link
              href="/#contact"
              className="text-gray-400 transition-colors hover:text-white"
            >
              Contact
            </Link>
            <a
              href="/Edwin-Ng-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition-colors hover:text-white"
            >
              Resume (PDF)
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition-colors hover:text-white"
            >
              GitHub profile
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-6 text-sm text-gray-500">
          © {currentYear} Edwin Ng. Built with Next.js and TailwindCSS.
        </div>
      </div>
    </footer>
  );
}
