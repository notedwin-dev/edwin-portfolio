"use client";

import { useEffect } from "react";
import Link from "next/link";
import "./globals.css";

export default function GlobalError({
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
    <html lang="en">
      <head>
        <title>Something went wrong | Edwin Ng</title>
      </head>
      <body
        className="bg-black text-white antialiased"
        style={{
          backgroundColor: "#000000",
          color: "#ffffff",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div className="flex min-h-screen items-center justify-center px-4 py-16">
          <main
            id="main-content"
            className="w-full max-w-xl rounded-2xl border border-gray-800 bg-gray-900/50 p-6 text-center sm:p-10"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-gray-400">
              Application error
            </p>
            <h1 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Something went wrong
            </h1>
            <p className="mb-8 text-base leading-relaxed text-gray-300">
              A critical error occurred while loading the site. Please try
              again, or return to the homepage.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => reset()}
                className="inline-flex h-11 items-center justify-center rounded-md bg-white px-4 text-sm font-medium text-black transition-colors hover:bg-gray-200"
              >
                Try again
              </button>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-md border border-gray-600 px-4 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
              >
                Back to home
              </Link>
              <Link
                href="/#contact"
                className="inline-flex h-11 items-center justify-center rounded-md border border-gray-600 px-4 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
              >
                Contact Edwin
              </Link>
            </div>
            {error.digest && (
              <p className="mt-6 text-xs text-gray-500">
                Error reference: {error.digest}
              </p>
            )}
          </main>
        </div>
      </body>
    </html>
  );
}
