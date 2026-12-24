"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type Ref,
  type TouchEvent as ReactTouchEvent,
} from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getAdjacentScreenshotIndex,
  getScreenshotCounterLabel,
  getScreenshotIndicatorLabel,
  type CaseStudyScreenshot,
} from "@/lib/case-study-screenshots";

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

const LIGHTBOX_ID = "case-study-lightbox";
const LIGHTBOX_TITLE_ID = "case-study-lightbox-title";
const LIGHTBOX_CAPTION_ID = "case-study-lightbox-caption";
const SWIPE_THRESHOLD_PX = 48;

export interface ScreenshotLightboxDialogProps {
  studyName: string;
  items: readonly CaseStudyScreenshot[];
  index: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
  dialogRef?: Ref<HTMLDivElement>;
}

/**
 * Presentational lightbox dialog. Kept free of portal and document effects so
 * its semantics can be rendered in server-side component tests.
 */
export function ScreenshotLightboxDialog({
  studyName,
  items,
  index,
  onClose,
  onPrevious,
  onNext,
  onSelect,
  dialogRef,
}: ScreenshotLightboxDialogProps) {
  const count = items.length;
  const safeIndex =
    count > 0 ? Math.min(Math.max(index, 0), count - 1) : 0;
  const active = items[safeIndex];
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  if (!active || count === 0) return null;

  const caption = active.caption.trim() || active.alt.trim();
  const credit = active.credit?.trim();
  const hasMultiple = count > 1;

  const handleTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || !hasMultiple) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (
      Math.abs(dx) < SWIPE_THRESHOLD_PX ||
      Math.abs(dx) <= Math.abs(dy)
    ) {
      return;
    }
    if (dx < 0) {
      onNext();
    } else {
      onPrevious();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-stretch justify-center bg-ink/95 p-2 sm:p-4 lg:p-6"
      data-case-study-lightbox-overlay
      data-ink-section
    >
      <div
        aria-hidden="true"
        data-case-study-lightbox-backdrop
        className="absolute inset-0"
        onClick={onClose}
      />
      <div
        id={LIGHTBOX_ID}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={LIGHTBOX_TITLE_ID}
        aria-describedby={LIGHTBOX_CAPTION_ID}
        tabIndex={-1}
        className="relative z-10 flex h-full max-h-full min-h-0 w-full max-w-[1320px] flex-col overflow-hidden rounded-xl border border-line-ink bg-ink text-surface outline-none"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line-ink px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-[11.5px] font-semibold uppercase tracking-[0.14em] text-muted-ink">
              {studyName}
            </p>
            <h2
              id={LIGHTBOX_TITLE_ID}
              className="mt-0.5 text-[15px] font-medium leading-snug text-surface"
            >
              Screenshot preview
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <p
              aria-live="polite"
              aria-atomic="true"
              className="whitespace-nowrap text-[13px] tabular-nums text-muted-ink"
            >
              {getScreenshotCounterLabel(safeIndex, count)}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close screenshot preview"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line-ink text-surface transition-colors hover:bg-white/10 motion-reduce:transition-none"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <figure className="flex min-h-0 flex-1 flex-col">
          <div
            className="relative min-h-0 flex-1 touch-pan-y touch-pinch-zoom px-4 py-4 sm:px-8 sm:py-6"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative h-full w-full">
              <Image
                key={active.src}
                src={active.src}
                alt={active.alt}
                fill
                sizes="(min-width: 1368px) 1272px, (min-width: 640px) calc(100vw - 96px), calc(100vw - 48px)"
                loading="eager"
                draggable={false}
                className="object-contain"
              />
            </div>
          </div>
          <figcaption
            id={LIGHTBOX_CAPTION_ID}
            className="mx-auto w-full max-w-[1100px] shrink-0 px-4 pb-4 sm:px-8 sm:pb-5"
          >
            <div className="border-t border-line-ink pt-3 sm:pt-4">
              <p className="text-[13.5px] leading-relaxed text-surface/90 sm:text-[14.5px]">
                {caption}
              </p>
              {credit ? (
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-ink">
                  {credit}
                </p>
              ) : null}
            </div>
          </figcaption>
        </figure>

        {hasMultiple ? (
          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-line-ink px-3 py-2.5 sm:px-6 sm:py-3">
            <button
              type="button"
              onClick={onPrevious}
              aria-label="Previous screenshot"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line-ink text-surface transition-colors hover:bg-white/10 motion-reduce:transition-none"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <div
              role="group"
              aria-label="Choose a screenshot"
              className="flex min-w-0 flex-1 items-center justify-start gap-0 overflow-x-auto sm:justify-center"
            >
              {items.map((item, itemIndex) => {
                const isActive = itemIndex === safeIndex;
                return (
                  <button
                    key={item.src}
                    type="button"
                    aria-label={getScreenshotIndicatorLabel(items, itemIndex)}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => onSelect(itemIndex)}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-[2px] rounded-full transition-all duration-300 motion-reduce:transition-none",
                        isActive
                          ? "w-5 bg-accent-ink"
                          : "w-3 bg-white/25 hover:bg-white/60",
                      )}
                    />
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next screenshot"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line-ink text-surface transition-colors hover:bg-white/10 motion-reduce:transition-none"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export interface CaseStudyLightboxProps {
  items: readonly CaseStudyScreenshot[];
  studyName: string;
  children: ReactNode;
}

/**
 * Case study screenshot preview provider. The page and every screenshot stay
 * server-rendered as normal images; this client wrapper only handles delegated
 * trigger clicks, the portal dialog, focus restoration, scroll lock, and inert
 * background handling.
 */
export function CaseStudyLightbox({
  items,
  studyName,
  children,
}: CaseStudyLightboxProps) {
  const count = items.length;
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const closeLightbox = useCallback(() => {
    setOpen(false);
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (count < 1) return;
      setIndex(getAdjacentScreenshotIndex(nextIndex, 0, count));
    },
    [count],
  );

  const goPrevious = useCallback(() => {
    if (count < 1) return;
    setIndex((previous) => getAdjacentScreenshotIndex(previous, -1, count));
  }, [count]);

  const goNext = useCallback(() => {
    if (count < 1) return;
    setIndex((previous) => getAdjacentScreenshotIndex(previous, 1, count));
  }, [count]);

  const handleRootClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (open || count < 1) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const trigger = target.closest<HTMLElement>("[data-screenshot-preview]");
    if (!trigger) return;
    const src = trigger.dataset.screenshotPreview;
    if (!src) return;
    const nextIndex = items.findIndex((item) => item.src === src);
    if (nextIndex < 0) return;
    event.preventDefault();
    triggerRef.current = trigger;
    setIndex(nextIndex);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const root = rootRef.current;
    const trigger = triggerRef.current;

    const scrollbarWidth = Math.max(
      0,
      window.innerWidth - document.documentElement.clientWidth,
    );
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      const currentPadding =
        parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
    }

    const rootWasInert = root?.inert ?? false;
    if (root) root.inert = true;

    const backgroundElements = Array.from(
      document.querySelectorAll<HTMLElement>(BACKGROUND_INERT_SELECTORS),
    ).filter(
      (element) => element !== dialog && !element.contains(dialog),
    );
    const previousInert = backgroundElements.map((element) => element.inert);
    backgroundElements.forEach((element) => {
      element.inert = true;
    });

    const getFocusableElements = () =>
      Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) =>
          !element.hasAttribute("disabled") &&
          element.getAttribute("aria-hidden") !== "true" &&
          (element.offsetWidth > 0 ||
            element.offsetHeight > 0 ||
            element.getClientRects().length > 0),
      );

    dialog.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusableElements();
        if (focusable.length === 0) {
          event.preventDefault();
          dialog.focus({ preventScroll: true });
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
            last.focus({ preventScroll: true });
          }
        } else if (
          active === last ||
          active === dialog ||
          !dialog.contains(active)
        ) {
          event.preventDefault();
          first.focus({ preventScroll: true });
        }
        return;
      }

      if (event.altKey || event.ctrlKey || event.metaKey) return;

      if (count > 1 && event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevious();
      } else if (count > 1 && event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      if (root) root.inert = rootWasInert;
      backgroundElements.forEach((element, elementIndex) => {
        element.inert = previousInert[elementIndex];
      });
      triggerRef.current = null;
      if (trigger && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [open, count, closeLightbox, goPrevious, goNext]);

  return (
    <div
      ref={rootRef}
      data-case-study-page
      className="min-h-screen bg-canvas text-ink"
      onClick={handleRootClick}
    >
      {children}
      {open && count > 0
        ? createPortal(
            <ScreenshotLightboxDialog
              studyName={studyName}
              items={items}
              index={index}
              dialogRef={dialogRef}
              onClose={closeLightbox}
              onPrevious={goPrevious}
              onNext={goNext}
              onSelect={goTo}
            />,
            document.body,
          )
        : null}
    </div>
  );
}
