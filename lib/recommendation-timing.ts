export const RECOMMENDATION_DWELL_MS = 7500;

export interface RecommendationDwellTick {
  elapsedMs: number;
  progress: number;
  shouldAdvance: boolean;
}

export function getRecommendationDwellProgress(
  elapsedMs: number,
  dwellMs: number = RECOMMENDATION_DWELL_MS,
) {
  if (!Number.isFinite(elapsedMs) || !Number.isFinite(dwellMs) || dwellMs <= 0) {
    return 0;
  }

  return Math.min(1, Math.max(0, elapsedMs / dwellMs));
}

/**
 * Tracks elapsed dwell time for the active recommendation. Pausing simply
 * stops calling tick(), so resuming continues from the elapsed position
 * instead of restarting the dwell. Call reset() on every slide change or
 * manual navigation.
 */
export class RecommendationDwell {
  private elapsedMs = 0;
  private readonly dwellMs: number;

  constructor(dwellMs: number = RECOMMENDATION_DWELL_MS) {
    this.dwellMs = dwellMs;
  }

  reset() {
    this.elapsedMs = 0;
  }

  get elapsed() {
    return this.elapsedMs;
  }

  get progress() {
    return getRecommendationDwellProgress(this.elapsedMs, this.dwellMs);
  }

  tick(deltaMs: number): RecommendationDwellTick {
    const safeDelta = Number.isFinite(deltaMs) ? Math.max(0, deltaMs) : 0;
    this.elapsedMs = Math.min(this.dwellMs, this.elapsedMs + safeDelta);
    const progress = getRecommendationDwellProgress(
      this.elapsedMs,
      this.dwellMs,
    );

    return {
      elapsedMs: this.elapsedMs,
      progress,
      shouldAdvance: this.elapsedMs >= this.dwellMs,
    };
  }
}
