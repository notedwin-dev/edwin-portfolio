"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUp, ChevronsUpDown, List, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CaseStudyTocItem {
  id: string;
  label: string;
}

const ACTIVE_SECTION_OFFSET = 140;

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

const BACKGROUND_INERT_SELECTORS = [
  "#main-content",
  "header",
  "footer",
  'a[href="#main-content"]',
].join(",");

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
  const pendingScrollIdRef = useRef<string | null>(null);
  const returnFocusRef = useRef(false);

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  const closeSheet = useCallback((returnFocus = true) => {
    returnFocusRef.current = returnFocus;
    setOpen(false);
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

  // While the sheet is open: lock page scroll, mark the background inert, close
  // on Escape, and trap focus inside the dialog. Scrolling/focusing a chosen
  // section waits for this effect's cleanup so the body scroll lock is released.
  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const backgroundElements = Array.from(
      document.querySelectorAll<HTMLElement>(BACKGROUND_INERT_SELECTORS)
    ).filter((element) => !element.contains(dialog));
    const previousInertStates = backgroundElements.map((element) =>
      element.hasAttribute("inert")
    );
    backgroundElements.forEach((element) => element.setAttribute("inert", ""));

    const getFocusableElements = () =>
      Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) =>
          !element.hasAttribute("disabled") &&
          element.getAttribute("aria-hidden") !== "true" &&
          (element.offsetWidth > 0 ||
            element.offsetHeight > 0 ||
            element.getClientRects().length > 0)
      );

    dialog.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSheet(true);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (
          active === first ||
          active === dialog ||
          !dialog.contains(active)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        active === last ||
        active === dialog ||
        !dialog.contains(active)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      backgroundElements.forEach((element, index) => {
        if (!previousInertStates[index]) {
          element.removeAttribute("inert");
        }
      });

      const pendingScrollId = pendingScrollIdRef.current;
      pendingScrollIdRef.current = null;
      if (pendingScrollId) {
        const target = document.getElementById(pendingScrollId);
        if (target) {
          target.focus({ preventScroll: true });
          target.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "start",
          });
        } else {
          trigger?.focus();
        }
      } else if (returnFocusRef.current) {
        trigger?.focus();
      }
      returnFocusRef.current = false;
    };
  }, [open, closeSheet]);

  // Close the sheet if the viewport grows into the desktop layout.
  useEffect(() => {
    if (!open) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => {
      if (desktopQuery.matches) closeSheet(false);
    };

    desktopQuery.addEventListener("change", handleChange);
    return () => desktopQuery.removeEventListener("change", handleChange);
  }, [open, closeSheet]);

  const handleSectionSelect = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();

    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, "", `#${id}`);
    }

    // Scroll and focus after the sheet unmounts and releases the scroll lock.
    pendingScrollIdRef.current = id;
    closeSheet(false);
  };

  const scrollToTop = () => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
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
            aria-controls={open ? "case-study-contents-sheet" : undefined}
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
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-gray-700 bg-gray-900/80 px-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xs:inline">Top</span>
          </button>
        </div>
      </div>

      {open &&
        createPortal(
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
          </div>,
          document.body
        )}
    </>
  );
}
