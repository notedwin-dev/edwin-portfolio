import { ProjectMedia } from "@/components/project-media";
import type { ContentDemo } from "@/lib/case-studies";
import {
  getProjectMedia,
  isProjectMediaKey,
  type ProjectMediaAsset,
} from "@/lib/project-media";

function resolveDemoAsset(
  studySlug: string,
  fileName: string,
): ProjectMediaAsset | null {
  if (!isProjectMediaKey(studySlug)) return null;
  const media = getProjectMedia(studySlug);
  const assets = [media.cover, ...(media.gallery ?? [])];
  return (
    assets.find((candidate) => candidate.src.endsWith(`/${fileName}`)) ?? null
  );
}

/**
 * Inline visual demo for a case study section item. Reuses existing assets
 * from the study's `PROJECT_MEDIA` entry in 16:10 Quiet Frames alongside the
 * text that explains them. Server-compatible.
 */
export function ContentDemo({
  studySlug,
  demo,
}: {
  studySlug: string;
  demo: ContentDemo;
}) {
  const items = demo.assets.flatMap((entry) => {
    const asset = resolveDemoAsset(studySlug, entry.asset);
    return asset ? [{ asset, label: entry.label }] : [];
  });

  if (items.length === 0) return null;

  return (
    <div
      id={demo.id}
      tabIndex={-1}
      role="group"
      aria-labelledby={`${demo.id}-heading`}
      className="mt-5 rounded-xl border border-line bg-canvas p-4 focus:outline-none sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div className="min-w-0">
          {demo.eyebrow && (
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-accent">
              {demo.eyebrow}
            </p>
          )}
          <h4
            id={`${demo.id}-heading`}
            className="mt-1 text-[16px] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[17px]"
          >
            {demo.heading}
          </h4>
          {demo.summary && (
            <p className="mt-1 max-w-[58ch] text-[13px] leading-[1.6] text-muted">
              {demo.summary}
            </p>
          )}
        </div>
        {demo.galleryLink && (
          <a
            href={demo.galleryLink.href}
            className="inline-flex min-h-11 shrink-0 items-center rounded-lg text-[13px] font-semibold text-accent underline decoration-accent/40 decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
          >
            {demo.galleryLink.label}
          </a>
        )}
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map(({ asset, label }) => (
          <div key={asset.src} className="min-w-0">
            <p className="mb-2 text-[13px] font-semibold leading-snug text-ink">
              {label}
            </p>
            <ProjectMedia
              asset={asset}
              aspectRatio="16 / 10"
              sizes="(min-width: 640px) 320px, calc(100vw - 72px)"
              captionClassName="text-[12px] leading-[1.55]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
