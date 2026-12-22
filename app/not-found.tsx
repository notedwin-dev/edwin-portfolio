import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, FolderOpen, Mail } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for could not be found on Edwin Ng's portfolio.",
  robots: {
    index: false,
    follow: false,
  },
};

const primaryActionClass = cn(
  buttonVariants({ size: "sm" }),
  "h-11 px-4 text-surface hover:bg-accent",
);

const secondaryActionClass = cn(
  buttonVariants({ variant: "outline", size: "sm" }),
  "h-11 border-line bg-surface px-4 text-ink hover:border-ink/25 hover:bg-line/40 hover:text-ink",
);

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:border focus:border-line focus:bg-surface focus:px-4 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 items-center justify-center focus:outline-none"
      >
        <div className="site-container flex max-w-3xl flex-col items-center py-16 text-center sm:py-24">
          <p className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted">
            Error 404
          </p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">
            The page you&apos;re looking for doesn&apos;t exist or may have
            moved. Try one of the links below instead.
          </p>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Link href="/" className={primaryActionClass}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
            <Link href="/projects" className={secondaryActionClass}>
              <FolderOpen className="h-4 w-4" aria-hidden="true" />
              View projects
            </Link>
            <Link href="/#contact" className={secondaryActionClass}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Edwin
            </Link>
            <a
              href="/Edwin-Ng-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryActionClass}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              View resume (PDF)
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
