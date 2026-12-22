import { cn } from "@/lib/utils"
import type { ProjectMediaVideo } from "@/lib/project-media"

export interface ProjectVideoProps {
  /** Video asset from `PROJECT_MEDIA`. Renders nothing when omitted/null. */
  video?: ProjectMediaVideo | null
  className?: string
  frameClassName?: string
  captionClassName?: string
}

function captionIdFor(src: string): string {
  return `${src.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "")}-caption`
}

/**
 * Quiet video frame: hairline border, surface background, 12px radius, and no
 * shadow. Uses native playback controls with no autoplay and stays
 * server-compatible so case studies can render it without a client boundary.
 */
export function ProjectVideo({
  video,
  className,
  frameClassName,
  captionClassName,
}: ProjectVideoProps) {
  if (!video) return null

  const caption = video.caption.trim()
  const credit = video.credit?.trim()
  const hasCaption = Boolean(caption || credit)
  const captionId = captionIdFor(video.src)

  return (
    <figure className={cn("m-0 flex min-w-0 flex-col gap-3", className)}>
      <div
        className={cn(
          "overflow-hidden rounded-xl border border-line bg-surface",
          frameClassName,
        )}
      >
        <video
          src={video.src}
          poster={video.poster}
          width={video.width}
          height={video.height}
          controls
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={video.alt}
          aria-describedby={hasCaption ? captionId : undefined}
          className="block h-auto w-full rounded-[11px] bg-ink object-contain"
          style={{ aspectRatio: `${video.width} / ${video.height}` }}
        />
      </div>
      {hasCaption ? (
        <figcaption
          id={captionId}
          className={cn(
            "text-[13px] leading-relaxed text-muted",
            captionClassName,
          )}
        >
          {caption}
          {credit ? (
            <span>
              {caption ? " · " : null}
              {credit}
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  )
}
