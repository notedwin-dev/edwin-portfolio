import Image from "next/image"
import { Expand } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ProjectMediaAsset } from "@/lib/project-media"

/** Matches `.site-container` horizontal padding across breakpoints. */
const DEFAULT_SIZES =
  "(min-width: 1320px) 1224px, (min-width: 1024px) calc(100vw - 96px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"

export interface ProjectMediaProps {
  /** Media asset from `PROJECT_MEDIA`. Renders nothing when omitted/null. */
  asset?: ProjectMediaAsset | null
  /** CSS aspect-ratio for the frame. Defaults to `16 / 10`. */
  aspectRatio?: string
  /** Responsive `sizes` hint passed to `next/image`. */
  sizes?: string
  /** Set true for above-the-fold media (for example a case study cover). */
  priority?: boolean
  /** Set false when a surrounding caption already explains the media. */
  showCaption?: boolean
  /**
   * Accessible name for a screenshot preview trigger. When set, the frame
   * opens the case study screenshot lightbox; omitted on other surfaces.
   */
  previewLabel?: string
  className?: string
  frameClassName?: string
  captionClassName?: string
}

/**
 * Quiet media frame: hairline border, surface background, 12px radius, and no
 * shadow. Server-compatible so project cards and case studies can render it
 * without adding a client boundary.
 */
export function ProjectMedia({
  asset,
  aspectRatio = "16 / 10",
  sizes = DEFAULT_SIZES,
  priority = false,
  showCaption = true,
  previewLabel,
  className,
  frameClassName,
  captionClassName,
}: ProjectMediaProps) {
  if (!asset) return null

  const isContain = asset.fit === "contain"
  const caption = asset.caption.trim()
  const credit = asset.credit?.trim()
  const hasCaption = showCaption && Boolean(caption || credit)
  const hasPreview = Boolean(previewLabel)

  return (
    <figure
      className={cn(
        "m-0 flex min-w-0 flex-col gap-3",
        hasPreview && "group",
        className,
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-xl border border-line bg-surface",
          hasPreview && "transition-colors group-hover:border-ink/25",
          frameClassName,
        )}
        style={{ aspectRatio }}
      >
        <div
          className={cn(
            "absolute",
            isContain ? "inset-3 sm:inset-5" : "inset-0",
          )}
        >
          <Image
            src={asset.src}
            alt={asset.alt}
            fill
            sizes={sizes}
            priority={priority}
            className={cn(
              "h-full w-full",
              isContain ? "object-contain" : "object-cover",
            )}
            style={
              asset.position ? { objectPosition: asset.position } : undefined
            }
          />
        </div>
        {hasPreview ? (
          <button
            type="button"
            data-screenshot-preview={asset.src}
            aria-label={previewLabel}
            aria-haspopup="dialog"
            className="absolute inset-2 z-10 cursor-zoom-in rounded-lg"
          />
        ) : null}
      </div>
      {hasCaption ? (
        <figcaption
          className={cn(
            "flex flex-1 items-start justify-between gap-3 text-[13px] leading-relaxed text-muted",
            captionClassName,
          )}
        >
          <span>
            {caption}
            {credit ? (
              <span>
                {caption ? " · " : null}
                {credit}
              </span>
            ) : null}
          </span>
          {hasPreview ? (
            <span
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-muted transition-colors group-hover:text-ink group-focus-within:text-ink motion-reduce:transition-none"
            >
              <Expand className="h-3.5 w-3.5" />
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  )
}
