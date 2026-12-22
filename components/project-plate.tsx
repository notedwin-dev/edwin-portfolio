import Image from "next/image"
import { cn } from "@/lib/utils"
import type { ProjectMediaAsset } from "@/lib/project-media"
import type { WorkCardTone } from "@/lib/work-cards"

export interface ProjectPlateProps {
  asset: ProjectMediaAsset
  sizes: string
  tone?: WorkCardTone
  priority?: boolean
  /** Extra classes for the outer matte (for example hover ring changes). */
  matteClassName?: string
  className?: string
}

/**
 * Ledger plate for work rows: a tonal matte around a 16:10 image with the
 * full caption and credit directly below. No shadows, no gradients, no
 * truncation.
 */
export function ProjectPlate({
  asset,
  sizes,
  tone = "ink",
  priority = false,
  matteClassName,
  className,
}: ProjectPlateProps) {
  const caption = asset.caption.trim()
  const credit = asset.credit?.trim()
  const isInk = tone === "ink"

  return (
    <figure className={cn("m-0 flex min-w-0 flex-col gap-2.5", className)}>
      <div
        className={cn(
          "rounded-plate bg-ink-3 p-2.5 ring-1 transition-[box-shadow] duration-300 lg:p-3",
          isInk ? "ring-white/10" : "ring-ink/10",
          matteClassName,
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-inner bg-ink-2">
          <Image
            src={asset.src}
            alt={asset.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="work-row-media h-full w-full object-cover"
            style={
              asset.position ? { objectPosition: asset.position } : undefined
            }
          />
        </div>
      </div>
      {caption || credit ? (
        <figcaption
          className={cn(
            "break-words text-xs leading-[1.5]",
            isInk ? "text-white/60" : "text-muted",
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
