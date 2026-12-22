"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUp, ChevronsUpDown, List, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CaseStudyTocItem } from "@/components/case-study-toc";

export type { CaseStudyTocItem };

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

function getActiveSectionId(items: CaseStudyTocItem[]) {
  const fallback = items[0]?.id ?? "";
  const documentElement = document.documentElement;
  const atBottom =
    window.innerHeight + window.scrollY >=
    documentElement.scrollHeight - 4;

  if (atBottom && items.length > 0) {
    return items[items.length - 1].id;
  }

  let currentId = fallback;
  for (const item of items) {
    const element = document.getElementById(item.id);
    if (!element) continue;
    if (element.getBoundingClientRect().top <= ACTIVE_SECTION_OFFSET) {
      currentId = item.id;
    }
  }
  return currentId;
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
      const nextId = getActiveSectionId(items);
      setActiveId((previous) => (previous === nextId ? previous : nextId));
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
      document.querySelectorAll<HTMLElement>(BACKGROUND_INERT_SELECTORS),
    ).filter((element) => !element.contains(dialog));
    const previousInertStates = backgroundElements.map((element) =>
      element.hasAttribute("inert"),
    );
    backgroundElements.forEach((element) => element.setAttribute("inert", ""));

    const getFocusableElements = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter(
        (element) =>
          !element.hasAttribute("disabled") &&
          element.getAttribute("aria-hidden") !== "true" &&
          (element.offsetWidth > 0 ||
            element.offsetHeight > 0 ||
            element.getClientRects().length > 0),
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
          trigger?.focus({ preventScroll: true });
        }
      } else if (returnFocusRef.current) {
        trigger?.focus({ preventScroll: true });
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
    id: string,
  ) => {
    event.preventDefault();

    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, "", `#${id}`);
    }

    setActiveId(id);
    // Scroll and focus after the sheet unmounts and releases the scroll lock.
    pendingScrollIdRef.current = id;
    closeSheet(false);
  };

  const scrollToTop = () => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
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
      <div className="sticky top-16 z-30 border-b border-line bg-canvas/95 backdrop-blur-sm lg:hidden">
        <div className="site-container flex items-center gap-2 py-1.5">
          <button
            ref={triggerRef}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? "case-study-contents-sheet" : undefined}
            onClick={() => setOpen(true)}
            className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-lg px-2 text-left text-[15px] font-medium text-ink transition-colors hover:bg-line/40"
          >
            <List className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
            <span className="shrink-0">Contents</span>
            <span className="min-w-0 truncate text-[13px] font-normal text-muted">
              {activeItem ? `· ${activeItem.label}` : ""}
            </span>
            <ChevronsUpDown
              className="ml-auto h-4 w-4 shrink-0 text-muted"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 text-[14px] font-medium text-ink transition-colors hover:bg-line/40"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xs:inline">Top</span>
          </button>
        </div>
      </div>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[60] flex items-end justify-center lg:hidden">
            <div
              className="absolute inset-0 bg-ink/25"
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
              className="relative z-10 flex max-h-[82dvh] w-full max-w-lg flex-col rounded-t-xl border-t border-line bg-surface outline-none"
            >
              <div
                className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-line"
                aria-hidden="true"
              />
              <div className="flex shrink-0 items-start justify-between gap-4 px-5 pb-3 pt-2.5">
                <div className="min-w-0">
                  <h2
                    id="case-study-contents-title"
                    className="text-[17px] font-semibold tracking-[-0.01em] text-ink"
                  >
                    On this page
                  </h2>
                  <p className="mt-0.5 truncate text-[13px] text-muted">
                    {studyName} case study
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => closeSheet(true)}
                  aria-label="Close contents"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-line/50 hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <nav
                aria-label="Case study sections"
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-line px-5 pb-[max(1rem,env(safe-area-inset-bottom))]"
              >
                <ul className="divide-y divide-line">
                  {items.map((item) => {
                    const isActive = item.id === activeId;

                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(event) => handleSectionSelect(event, item.id)}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "flex min-h-12 items-center justify-between gap-3 py-2.5 text-[15px] transition-colors",
                            isActive
                              ? "font-medium text-ink"
                              : "text-muted hover:text-ink",
                          )}
                        >
                          <span className="min-w-0">{item.label}</span>
                          <span
                            className={cn(
                              "h-4 w-0.5 shrink-0 rounded-full",
                              isActive ? "bg-accent" : "bg-transparent",
                            )}
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
