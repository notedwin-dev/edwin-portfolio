import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, FolderOpen, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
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

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to main content
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center focus:outline-none sm:px-6"
      >
        <p className="mb-4 rounded-full border border-gray-800 bg-gray-900/60 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
          Error 404
        </p>
        <h1 className="mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
          Page not found
        </h1>
        <p className="mb-8 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Try one of the links below instead.
        </p>
        <div className="flex w-full flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/"
            className={cn(
              buttonVariants({ size: "sm" }),
              "h-11 bg-white text-black hover:bg-gray-200"
            )}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
            )}
          >
            <FolderOpen className="h-4 w-4" aria-hidden="true" />
            View projects
          </Link>
          <Link
            href="/#contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
            )}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact Edwin
          </Link>
          <a
            href="/Edwin-Ng-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
            )}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            View resume (PDF)
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
