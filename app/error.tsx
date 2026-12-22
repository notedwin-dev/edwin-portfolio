"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, Mail, RefreshCw } from "lucide-react";

const primaryActionClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-ink px-4 text-sm font-medium text-surface transition-colors hover:bg-accent";

const secondaryActionClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-ink/25 hover:bg-line/40";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:border focus:border-line focus:bg-surface focus:px-4 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to main content
      </a>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 items-center justify-center px-4 py-16 focus:outline-none"
      >
        <div className="w-full max-w-xl rounded-xl border border-line bg-surface p-6 text-center sm:p-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted">
            Unexpected error
          </p>
          <h1 className="mb-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Something went wrong
          </h1>
          <p className="mb-8 text-base leading-relaxed text-muted">
            An unexpected error occurred while loading this page. You can try
            again, or head back to the homepage.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => reset()}
              className={primaryActionClass}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try again
            </button>
            <Link href="/" className={secondaryActionClass}>
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
            <Link href="/#contact" className={secondaryActionClass}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Edwin
            </Link>
          </div>
          {error.digest && (
            <p className="mt-6 text-xs text-muted">
              Error reference: {error.digest}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
