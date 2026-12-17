import {
  ArrowUp,
  Briefcase,
  Download,
  Github,
  Handshake,
  Heart,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProfile } from "@/lib/site";

const QUICK_LINKS = [
  { href: "#about", label: "About Me" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#profiles", label: "Official Profiles" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const github = getProfile("github");
  const linkedin = getProfile("linkedin");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800 bg-gray-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Section */}
          <div className="space-y-4">
            <h2 className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-2xl font-bold text-transparent">
              Edwin Ng
            </h2>
            <p className="leading-relaxed text-gray-400">
              Edwin Ng, known online as NotEdwin, is a self-taught full-stack
              developer passionate about building scalable web applications and
              helping the developer community grow.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="h-11 w-11 bg-gray-900/60 hover:bg-gray-800"
              >
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${github.label} profile for Edwin Ng (opens in new tab)`}
                >
                  <Github
                    className="!h-5 !w-5"
                    aria-hidden="true"
                    focusable="false"
                  />
                </a>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="h-11 w-11 bg-gray-900/60 hover:bg-gray-800"
              >
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${linkedin.label} profile for Edwin Ng (opens in new tab)`}
                >
                  <Linkedin
                    className="!h-5 !w-5"
                    aria-hidden="true"
                    focusable="false"
                  />
                </a>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="h-11 w-11 bg-gray-900/60 hover:bg-gray-800"
              >
                <a
                  href="mailto:hi@notedwin.dev"
                  aria-label="Email Edwin Ng at hi@notedwin.dev"
                >
                  <Mail
                    className="!h-5 !w-5"
                    aria-hidden="true"
                    focusable="false"
                  />
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-labelledby="footer-quick-links" className="space-y-3">
            <h3
              id="footer-quick-links"
              className="text-lg font-semibold text-white"
            >
              Quick Links
            </h3>
            <ul className="space-y-1">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Get In Touch</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-gray-500"
                  aria-hidden="true"
                />
                <a
                  href="mailto:hi@notedwin.dev"
                  className="inline-flex min-h-11 items-center break-all transition-colors hover:text-white"
                >
                  hi@notedwin.dev
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin
                  className="h-4 w-4 shrink-0 text-gray-500"
                  aria-hidden="true"
                />
                <span>Kuala Lumpur, Malaysia</span>
              </li>
              <li className="flex items-center gap-3">
                <Briefcase
                  className="h-4 w-4 shrink-0 text-gray-500"
                  aria-hidden="true"
                />
                <span>Available for freelance work</span>
              </li>
            </ul>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-11 border-gray-600 bg-transparent text-white hover:border-transparent hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-500 hover:text-white"
              >
                <a href="#contact">
                  <Handshake className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    Let&apos;s Work Together
                  </span>
                  <span className="sm:hidden">Contact</span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-11 border-gray-600 bg-transparent text-white hover:border-blue-500 hover:bg-blue-600"
              >
                <a
                  href="/Edwin-Ng-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline" aria-hidden="true">
                    Download CV
                  </span>
                  <span className="sm:hidden" aria-hidden="true">
                    CV
                  </span>
                  <span className="sr-only">
                    Download CV (PDF, opens in new tab)
                  </span>
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 sm:flex-row">
          <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-center text-sm text-gray-400 sm:text-left">
            <span>© {currentYear} Edwin Ng.</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              Made with
              <Heart
                className="h-4 w-4 text-red-500"
                fill="currentColor"
                aria-hidden="true"
              />
              <span className="sr-only">love</span>
            </span>
            <span>using Next.js &amp; TailwindCSS</span>
          </p>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="h-11 shrink-0 hover:bg-gray-800"
          >
            <a href="#hero" className="group inline-flex items-center gap-2">
              <ArrowUp
                className="h-4 w-4 group-hover:text-cyan-400"
                aria-hidden="true"
              />
              <span className="group-hover:text-cyan-400">Back to Top</span>
            </a>
          </Button>
        </div>
      </div>
    </footer>
  );
}
