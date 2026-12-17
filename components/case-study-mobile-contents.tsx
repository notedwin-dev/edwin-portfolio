"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronsUpDown, List, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CaseStudyTocItem {
  id: string;
  label: string;
}

const ACTIVE_SECTION_OFFSET = 140;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function CaseStudyMobileContents({
  items,
  studyName,
}: {
  items: CaseStudyTocItem[];
  studyName: string;
}) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  const closeSheet = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  // Track which section is currently in view so the compact trigger shows context.
  useEffect(() => {
    const updateActiveSection = () => {
      let currentId = items[0]?.id ?? "";

      for (const item of items) {
        const element = document.getElementById(item.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= ACTIVE_SECTION_OFFSET) {
          currentId = item.id;
        }
      }

      setActiveId((previous) => (previous === currentId ? previous : currentId));
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [items]);

  // While the sheet is open: lock page scroll, close on Escape, and trap focus.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const dialog = dialogRef.current;
    dialog?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSheet(true);
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeSheet]);

  // Close the sheet if the viewport grows into the desktop layout.
  useEffect(() => {
    if (!open) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => {
      if (desktopQuery.matches) setOpen(false);
    };

    desktopQuery.addEventListener("change", handleChange);
    return () => desktopQuery.removeEventListener("change", handleChange);
  }, [open]);

  const handleSectionSelect = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    const target = document.getElementById(id);

    setOpen(false);

    if (!target) return;

    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, "", `#${id}`);
    }

    target.focus({ preventScroll: true });
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    triggerRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <div className="sticky top-14 z-30 -mx-4 border-b border-gray-800/80 bg-black/90 px-4 py-1.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
        <div className="flex items-center gap-2">
          <button
            ref={triggerRef}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="case-study-contents-sheet"
            onClick={() => setOpen(true)}
            className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-lg border border-gray-700 bg-gray-900/80 px-3 text-left text-sm font-semibold text-white transition-colors hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <List className="h-4 w-4 shrink-0 text-gray-300" aria-hidden="true" />
            <span className="shrink-0">Contents</span>
            <span className="min-w-0 truncate text-xs font-normal text-gray-400">
              {activeItem ? `· ${activeItem.label}` : ""}
            </span>
            <ChevronsUpDown
              className="ml-auto h-4 w-4 shrink-0 text-gray-400"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-gray-700 bg-gray-900/80 px-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xs:inline">Top</span>
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center lg:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => closeSheet(true)}
          />
          <div
            id="case-study-contents-sheet"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-contents-title"
            tabIndex={-1}
            className="relative z-10 flex max-h-[82vh] w-full max-w-lg flex-col rounded-t-2xl border-t border-gray-700 bg-gray-950 shadow-2xl outline-none"
          >
            <div
              className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-gray-700"
              aria-hidden="true"
            />
            <div className="flex shrink-0 items-start justify-between gap-4 px-4 pb-3 pt-2.5 sm:px-5">
              <div className="min-w-0">
                <h2
                  id="case-study-contents-title"
                  className="text-base font-semibold text-white"
                >
                  On this page
                </h2>
                <p className="mt-0.5 truncate text-xs text-gray-400">
                  {studyName} case study
                </p>
              </div>
              <button
                type="button"
                onClick={() => closeSheet(true)}
                aria-label="Close contents"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gray-700 bg-gray-900 text-gray-200 transition-colors hover:bg-gray-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <nav
              aria-label="Case study sections"
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-gray-800 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-5"
            >
              <ul className="divide-y divide-gray-800/80">
                {items.map((item) => {
                  const isActive = item.id === activeId;

                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => handleSectionSelect(event, item.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "flex min-h-12 items-center justify-between gap-3 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:text-white",
                          isActive
                            ? "font-semibold text-white"
                            : "text-gray-300 hover:text-white"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-white"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
