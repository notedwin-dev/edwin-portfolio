"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { RECOMMENDATION_DWELL_MS, RecommendationDwell } from "@/lib/recommendation-timing";

export interface Recommendation {
  name: string;
  title: string;
  company: string;
  date: string;
  relationship: string;
  linkedinUrl: string;
  profileImage: string;
  content: string;
}

interface RecommendationsCarouselProps {
  recommendations: Recommendation[];
  labelledBy: string;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  dragging: boolean;
}

const AUTOPLAY_INTERVAL_MS = RECOMMENDATION_DWELL_MS;
const DRAG_START_THRESHOLD_PX = 8;
const SWIPE_THRESHOLD_PX = 48;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function subscribeVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

function getVisibilitySnapshot() {
  return document.hidden;
}

function getVisibilityServerSnapshot() {
  return false;
}

function getSlideNumber(slideIndex: number) {
  return String(slideIndex + 1).padStart(2, "0");
}

export function RecommendationsCarousel({
  recommendations,
  labelledBy,
}: RecommendationsCarouselProps) {
  const count = recommendations.length;
  const [index, setIndex] = useState(0);
  const [autoplayOverride, setAutoplayOverride] = useState<boolean | null>(
    null,
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [dwellEpoch, setDwellEpoch] = useState(0);

  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const isDocumentHidden = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    getVisibilityServerSnapshot,
  );

  const isAutoplayOn = autoplayOverride ?? !isReducedMotion;
  const isManuallyPaused = !isAutoplayOn;
  const isHeld =
    isHovered || isFocusWithin || isPointerDown || isDocumentHidden;
  const isAutoAdvancing = isAutoplayOn && !isHeld;
  const isProgressEnabled =
    count > 1 && (autoplayOverride !== null || !isReducedMotion);
  const progressState = !isProgressEnabled
    ? "disabled"
    : isAutoAdvancing
      ? "running"
      : "paused";

  const dragStateRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const suppressClickTimerRef = useRef<number | null>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const dwellRef = useRef<RecommendationDwell | null>(null);
  if (dwellRef.current === null) {
    dwellRef.current = new RecommendationDwell(AUTOPLAY_INTERVAL_MS);
  }
  const frameRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);

  const safeIndex = count > 0 ? index % count : 0;

  const paintProgress = useCallback((progress: number) => {
    const fill = progressFillRef.current;
    if (!fill) return;
    fill.style.transform = `scaleX(${progress})`;
  }, []);

  const restartDwell = useCallback(() => {
    dwellRef.current?.reset();
    lastFrameTimeRef.current = null;
    paintProgress(0);
    setDwellEpoch((epoch) => epoch + 1);
  }, [paintProgress]);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (count < 1) return;
      setIndex(((nextIndex % count) + count) % count);
      restartDwell();
    },
    [count, restartDwell],
  );

  const goPrevious = useCallback(() => {
    if (count < 1) return;
    setIndex((previous) => (previous - 1 + count) % count);
    restartDwell();
  }, [count, restartDwell]);

  const goNext = useCallback(() => {
    if (count < 1) return;
    setIndex((previous) => (previous + 1) % count);
    restartDwell();
  }, [count, restartDwell]);

  // Every slide change or manual navigation starts a fresh dwell at 0%.
  useEffect(() => {
    dwellRef.current?.reset();
    lastFrameTimeRef.current = performance.now();
    paintProgress(0);
  }, [safeIndex, dwellEpoch, paintProgress]);

  // Reduced motion without an explicit Play toggle leaves the progress
  // indicator disabled and clears any elapsed dwell.
  useEffect(() => {
    if (isProgressEnabled) return;
    dwellRef.current?.reset();
    lastFrameTimeRef.current = null;
    paintProgress(0);
  }, [isProgressEnabled, paintProgress]);

  // Advance the bar and slide from real frame deltas only while running.
  // Pausing cleans up the frame but preserves elapsed dwell so resuming
  // continues from the frozen position.
  useEffect(() => {
    if (!isProgressEnabled || !isAutoAdvancing) return;

    const dwell = dwellRef.current;
    if (!dwell) return;

    let active = true;
    // Count time from the moment this running segment began, including the
    // first frame interval, so pausing/resuming does not lose elapsed time.
    lastFrameTimeRef.current = performance.now();

    const step = (timestamp: number) => {
      if (!active) return;

      if (document.hidden) {
        lastFrameTimeRef.current = null;
        frameRef.current = window.requestAnimationFrame(step);
        return;
      }

      const previousTimestamp = lastFrameTimeRef.current;
      if (previousTimestamp === null) {
        lastFrameTimeRef.current = timestamp;
        frameRef.current = window.requestAnimationFrame(step);
        return;
      }

      lastFrameTimeRef.current = timestamp;
      const deltaMs = Math.max(0, timestamp - previousTimestamp);
      const tick = dwell.tick(deltaMs);
      paintProgress(tick.progress);

      if (tick.shouldAdvance) {
        frameRef.current = null;
        lastFrameTimeRef.current = null;
        dwell.reset();
        paintProgress(0);
        setIndex((previous) => (previous + 1) % count);
        return;
      }

      frameRef.current = window.requestAnimationFrame(step);
    };

    frameRef.current = window.requestAnimationFrame(step);

    return () => {
      active = false;
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      lastFrameTimeRef.current = null;
    };
  }, [
    isProgressEnabled,
    isAutoAdvancing,
    count,
    safeIndex,
    dwellEpoch,
    paintProgress,
  ]);

  const finishPointerInteraction = useCallback(
    (commit: boolean) => {
      const state = dragStateRef.current;
      if (!state) return;

      dragStateRef.current = null;
      setDragOffset(0);
      setIsPointerDown(false);

      if (!state.dragging) return;

      suppressClickRef.current = true;
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current);
      }
      suppressClickTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);

      if (!commit || Math.abs(state.dx) < SWIPE_THRESHOLD_PX) return;

      if (state.dx < 0) {
        goNext();
      } else {
        goPrevious();
      }
    },
    [goNext, goPrevious],
  );

  useEffect(() => {
    if (!isPointerDown) return;

    const handleRelease = () => finishPointerInteraction(true);
    const handleCancel = () => finishPointerInteraction(false);

    window.addEventListener("pointerup", handleRelease);
    window.addEventListener("pointercancel", handleCancel);
    window.addEventListener("blur", handleCancel);

    return () => {
      window.removeEventListener("pointerup", handleRelease);
      window.removeEventListener("pointercancel", handleCancel);
      window.removeEventListener("blur", handleCancel);
    };
  }, [isPointerDown, finishPointerInteraction]);

  useEffect(() => {
    return () => {
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current);
      }
    };
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      dy: 0,
      dragging: false,
    };
    suppressClickRef.current = false;
    setIsPointerDown(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== event.pointerId) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    state.dx = dx;
    state.dy = dy;

    if (!state.dragging) {
      if (
        Math.abs(dy) > DRAG_START_THRESHOLD_PX &&
        Math.abs(dy) >= Math.abs(dx)
      ) {
        return;
      }

      if (
        Math.abs(dx) > DRAG_START_THRESHOLD_PX &&
        Math.abs(dx) > Math.abs(dy)
      ) {
        state.dragging = true;
      }
    }

    if (state.dragging) {
      setDragOffset(isReducedMotion ? 0 : dx);
    }
  };

  const handlePointerUp = () => {
    finishPointerInteraction(true);
  };

  const handlePointerCancel = () => {
    finishPointerInteraction(false);
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const handleFocus = () => {
    setIsFocusWithin(true);
  };

  const handleBlur = (event: ReactFocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget;
    if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) {
      return;
    }
    setIsFocusWithin(false);
  };

  const handleAutoplayToggle = () => {
    if (isAutoplayOn) {
      setAutoplayOverride(false);
      return;
    }

    // Explicit Play resumes from the frozen elapsed position even though the
    // toggle button keeps focus/hover after the click. New hover or focus
    // inside the carousel pauses again.
    setIsHovered(false);
    setIsFocusWithin(false);
    setIsPointerDown(false);
    setAutoplayOverride(true);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  if (count === 0) return null;

  const totalLabel = getSlideNumber(count - 1);
  const currentLabel = getSlideNumber(safeIndex);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelledBy}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") setIsHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") setIsHovered(false);
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="mt-8 min-w-0 rounded-control lg:mt-10"
    >
      <div className="-mx-2 -my-1 overflow-hidden">
        <div
          aria-live={isAutoAdvancing ? "off" : "polite"}
          onClickCapture={handleClickCapture}
          className={cn(
            "flex touch-pan-y items-stretch",
            !isReducedMotion && "transition-transform duration-700 ease-out",
            isPointerDown && "select-none transition-none",
          )}
          style={{
            transform: `translate3d(calc(-${safeIndex * 100}% + ${dragOffset}px), 0, 0)`,
          }}
        >
          {recommendations.map((recommendation, slideIndex) => {
            const isActive = slideIndex === safeIndex;

            return (
              <article
                key={recommendation.name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${slideIndex + 1} of ${count}`}
                aria-hidden={isActive ? undefined : true}
                inert={!isActive}
                className="grid w-full min-w-0 shrink-0 grid-cols-1 gap-8 px-2 py-1 lg:grid-cols-12 lg:gap-10"
              >
                <blockquote className="min-w-0 lg:col-span-8">
                  <p className="font-display text-[clamp(1.25rem,2.1vw,2rem)] font-normal leading-[1.42] tracking-[-0.015em] text-ink">
                    &ldquo;{recommendation.content}&rdquo;
                  </p>
                </blockquote>

                <div className="min-w-0 self-start border-t border-ink/15 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
                  <div className="flex items-start gap-4">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-control bg-surface ring-1 ring-ink/10">
                      <Image
                        src={recommendation.profileImage}
                        alt=""
                        width={48}
                        height={48}
                        sizes="48px"
                        loading="eager"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[16px] font-medium leading-snug text-ink">
                        {recommendation.name}
                      </h3>
                      <p className="mt-0.5 text-[13px] leading-snug text-muted">
                        {recommendation.title}
                        {recommendation.company
                          ? ` at ${recommendation.company}`
                          : ""}
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                        {recommendation.relationship} · {recommendation.date}
                      </p>
                      <a
                        href={recommendation.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-1 inline-flex min-h-11 items-center gap-1 rounded-control text-[13px] font-medium text-ink transition-colors hover:text-accent"
                      >
                        View LinkedIn profile
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px]"
                          aria-hidden="true"
                        />
                        <span className="sr-only">
                          {" "}
                          for {recommendation.name} (opens in new tab)
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="relative mt-8 flex flex-col gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:mt-10">
        <div
          aria-hidden="true"
          data-recommendations-progress={progressState}
          className="pointer-events-none absolute inset-x-0 -top-px h-0.5 overflow-hidden"
        >
          {isProgressEnabled ? (
            <div
              ref={progressFillRef}
              className="h-full w-full origin-left scale-x-0 bg-accent"
            />
          ) : null}
        </div>

        <div className="flex min-w-0 items-center gap-4">
          <p
            aria-hidden="true"
            className="font-display text-[24px] leading-none tracking-[-0.02em] text-ink"
          >
            {currentLabel}
            <span className="ml-1.5 text-[15px] text-muted">
              / {totalLabel}
            </span>
          </p>
          <div
            role="group"
            aria-label="Choose a recommendation"
            className="flex items-center"
          >
            {recommendations.map((recommendation, slideIndex) => {
              const isActive = slideIndex === safeIndex;

              return (
                <button
                  key={recommendation.name}
                  type="button"
                  aria-label={`Show recommendation ${slideIndex + 1} of ${count}: ${recommendation.name}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => goTo(slideIndex)}
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-control"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-[2px] rounded-full transition-all duration-300 motion-reduce:transition-none",
                      isActive
                        ? "w-5 bg-accent"
                        : "w-3 bg-ink/25 group-hover:bg-ink/60",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous recommendation"
            onClick={goPrevious}
            className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-ink/15 bg-surface text-ink transition-colors hover:border-ink/30 hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next recommendation"
            onClick={goNext}
            className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-ink/15 bg-surface text-ink transition-colors hover:border-ink/30 hover:text-accent"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={
              isManuallyPaused
                ? "Play automatic rotation"
                : "Pause automatic rotation"
            }
            aria-pressed={isManuallyPaused}
            onClick={handleAutoplayToggle}
            className="inline-flex h-11 items-center gap-2 rounded-control border border-ink/15 bg-surface px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-ink/30 hover:text-accent"
          >
            {isManuallyPaused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isManuallyPaused ? "Play" : "Pause"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
