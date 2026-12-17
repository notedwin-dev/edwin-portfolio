"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, Mail, RefreshCw } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
    <div className="flex min-h-screen items-center justify-center bg-black px-4 py-16 text-white">
      <main
        id="main-content"
        className="w-full max-w-xl rounded-2xl border border-gray-800 bg-gray-900/50 p-6 text-center sm:p-10"
      >
        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-gray-400">
          Unexpected error
        </p>
        <h1 className="mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
          Something went wrong
        </h1>
        <p className="mb-8 text-base leading-relaxed text-gray-300">
          An unexpected error occurred while loading this page. You can try
          again, or head back to the homepage.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => reset()}
            className={cn(
              buttonVariants({ size: "sm" }),
              "h-11 bg-white text-black hover:bg-gray-200"
            )}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </button>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
            )}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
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
        </div>
        {error.digest && (
          <p className="mt-6 text-xs text-gray-500">
            Error reference: {error.digest}
          </p>
        )}
      </main>
    </div>
  );
}
