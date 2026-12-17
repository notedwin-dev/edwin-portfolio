"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function CaseStudyBackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 700);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  const handleClick = () => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    // This button unmounts once scrollY drops below the visibility threshold.
    // Move focus to the main landmark first so it never falls back to <body>
    // when the button disappears, and keep preventScroll so the smooth scroll
    // to the top is not interrupted.
    document.getElementById("main-content")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="fixed bottom-5 right-5 z-30 hidden h-11 w-11 items-center justify-center rounded-full border border-gray-700 bg-gray-900/95 text-white shadow-lg shadow-black/40 backdrop-blur transition-colors hover:border-gray-500 hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black lg:inline-flex"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">Back to top</span>
    </button>
  );
}
