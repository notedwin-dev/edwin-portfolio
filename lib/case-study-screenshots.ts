import type { CaseStudy } from "@/lib/case-studies";
import {
  getProjectMedia,
  isProjectMediaKey,
  type ProjectMediaAsset,
  type ProjectMediaSet,
} from "@/lib/project-media";

export type CaseStudyScreenshot = ProjectMediaAsset;

export type CaseStudyScreenshotSource = Pick<CaseStudy, "slug" | "sections">;

/**
 * Resolve a `ContentDemo` asset file name against a study's media set so
 * inline demos and the screenshot lightbox share the same manifest metadata.
 */
export function resolveDemoAssetFromSet(
  media: ProjectMediaSet,
  fileName: string,
): ProjectMediaAsset | null {
  const assets = [media.cover, ...(media.gallery ?? [])];
  return (
    assets.find((candidate) => candidate.src.endsWith(`/${fileName}`)) ?? null
  );
}

/**
 * Resolve a `ContentDemo` asset for a case study slug. Returns null when the
 * slug is not a media key or the file name is not part of that study's media.
 */
export function resolveCaseStudyDemoAsset(
  studySlug: string,
  fileName: string,
): ProjectMediaAsset | null {
  if (!isProjectMediaKey(studySlug)) return null;
  return resolveDemoAssetFromSet(getProjectMedia(studySlug), fileName);
}

/**
 * Collect every screenshot shown in a case study in reading order: cover,
 * gallery images, then inline `ContentItem.demo` assets. Assets are deduped
 * by `src` so the lightbox carousel never repeats the same screenshot.
 */
export function getCaseStudyScreenshots(
  study: CaseStudyScreenshotSource,
  media?: ProjectMediaSet | null,
): CaseStudyScreenshot[] {
  const studyMedia =
    media ??
    (isProjectMediaKey(study.slug) ? getProjectMedia(study.slug) : null);
  if (!studyMedia) return [];

  const candidates: ProjectMediaAsset[] = [
    studyMedia.cover,
    ...(studyMedia.gallery ?? []),
  ];

  for (const section of study.sections) {
    for (const item of section.items ?? []) {
      if (!item.demo) continue;
      for (const entry of item.demo.assets) {
        const asset = resolveDemoAssetFromSet(studyMedia, entry.asset);
        if (asset) candidates.push(asset);
      }
    }
  }

  const seen = new Set<string>();
  return candidates.filter((asset) => {
    if (seen.has(asset.src)) return false;
    seen.add(asset.src);
    return true;
  });
}

/**
 * Find a screenshot's index by its manifest `src`, for linking inline demo
 * frames and gallery frames to the same carousel entry.
 */
export function getScreenshotIndex(
  screenshots: readonly CaseStudyScreenshot[],
  src: string,
): number {
  return screenshots.findIndex((screenshot) => screenshot.src === src);
}

/** Accessible name for a screenshot preview trigger or indicator. */
export function getScreenshotPreviewLabel(
  screenshots: readonly CaseStudyScreenshot[],
  index: number,
): string {
  const screenshot = screenshots[index];
  if (!screenshot) return "";
  const description = screenshot.caption.trim() || screenshot.alt.trim();
  return `Preview screenshot ${index + 1} of ${screenshots.length}: ${description}`;
}

/** Preview label resolved by source path, or undefined when not in the set. */
export function getScreenshotPreviewLabelForSrc(
  screenshots: readonly CaseStudyScreenshot[],
  src: string,
): string | undefined {
  const index = getScreenshotIndex(screenshots, src);
  return index >= 0 ? getScreenshotPreviewLabel(screenshots, index) : undefined;
}

/** Accessible name for an indicator that selects a specific screenshot. */
export function getScreenshotIndicatorLabel(
  screenshots: readonly CaseStudyScreenshot[],
  index: number,
): string {
  const screenshot = screenshots[index];
  if (!screenshot) return "";
  const description = screenshot.caption.trim() || screenshot.alt.trim();
  return `Show screenshot ${index + 1} of ${screenshots.length}: ${description}`;
}

/**
 * Adjacent screenshot index for prev/next controls and arrow keys. Navigation
 * wraps around at both ends; single and empty sets stay at index 0.
 */
export function getAdjacentScreenshotIndex(
  index: number,
  delta: number,
  count: number,
): number {
  if (count <= 1) return 0;
  return (((index + delta) % count) + count) % count;
}

/** Visible counter copy, for example `1 of 4` or `1 of 1`. */
export function getScreenshotCounterLabel(index: number, count: number): string {
  if (count <= 0) return "0 of 0";
  return `${Math.min(Math.max(index, 0), count - 1) + 1} of ${count}`;
}
