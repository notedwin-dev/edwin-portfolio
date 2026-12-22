import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { ProjectPlate } from "@/components/project-plate"
import { getProjectMedia } from "@/lib/project-media"
import { cn } from "@/lib/utils"
import type {
  WorkCard as WorkCardData,
  WorkCardAction,
  WorkCardStatusKind,
  WorkCardTone,
} from "@/lib/work-cards"

export interface WorkRowProps {
  card: WorkCardData
  tone?: WorkCardTone
  sizes: string
  priority?: boolean
}

function StatusMark({
  kind,
  tone,
}: {
  kind: WorkCardStatusKind
  tone: WorkCardTone
}) {
  const isInk = tone === "ink"

  if (kind === "live") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-block h-2 w-2 shrink-0 rounded-full",
          isInk ? "bg-live-ink" : "bg-live",
        )}
      />
    )
  }

  if (kind === "archived") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-block h-2 w-2 shrink-0 rounded-[1px] border-[1.5px]",
          isInk ? "border-white/75" : "border-muted",
        )}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-2 w-2 shrink-0 rounded-full border-[1.5px]",
        isInk ? "border-white/80" : "border-muted",
      )}
    />
  )
}

function WorkMeta({
  meta,
  tone,
}: {
  meta: WorkCardData["meta"]
  tone: WorkCardTone
}) {
  const isInk = tone === "ink"
  const labelClass = cn(
    "text-[10px] font-medium uppercase leading-[1.55] tracking-[0.12em]",
    isInk ? "text-white/55" : "text-muted",
  )
  const valueClass = cn(
    "min-w-0 break-words text-[13px] leading-[1.55]",
    isInk ? "text-white/75" : "text-ink/80",
  )

  return (
    <dl className="flex flex-col gap-1">
      <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-2">
        <dt className={labelClass}>Role</dt>
        <dd className={valueClass}>{meta.role}</dd>
      </div>
      <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-2">
        <dt className={labelClass}>Stack</dt>
        <dd className={valueClass}>{meta.stack}</dd>
      </div>
    </dl>
  )
}

function ActionLink({
  action,
  cardTitle,
  tone,
  variant,
}: {
  action: WorkCardAction
  cardTitle: string
  tone: WorkCardTone
  variant: "primary" | "secondary"
}) {
  const isInk = tone === "ink"
  const isPrimary = variant === "primary"
  const Icon = action.external ? ArrowUpRight : ArrowRight
  const icon = (
    <Icon
      className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px] motion-safe:group-focus-within:translate-x-[3px]"
      aria-hidden="true"
    />
  )
  const label = (
    <>
      {action.label}
      <span className="sr-only">
        {" "}
        for {cardTitle}
        {action.external ? " (opens in new tab)" : ""}
      </span>
    </>
  )
  const className = isPrimary
    ? cn(
        "group inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-control px-4 text-[14px] font-medium transition-colors",
        isInk
          ? "bg-surface text-ink hover:bg-stone"
          : "bg-ink text-white hover:bg-ink-3",
      )
    : cn(
        "group inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-control px-1 text-[14px] font-medium transition-colors",
        isInk ? "text-white/75 hover:text-white" : "text-muted hover:text-ink",
      )

  return action.external ? (
    <a
      href={action.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {label}
      {icon}
    </a>
  ) : (
    <Link href={action.href} className={className}>
      {label}
      {icon}
    </Link>
  )
}

/**
 * Editorial ledger row used by the homepage Selected Work section (ink tone)
 * and the /projects index (paper tone). The 16:10 plate sits beside the text
 * column on tablet and desktop and stacks above it on mobile. The stretched
 * primary title link covers the whole row, with action controls layered above
 * it and secondary links kept individually accessible.
 */
export function WorkRow({
  card,
  tone = "ink",
  sizes,
  priority = false,
}: WorkRowProps) {
  const isInk = tone === "ink"
  const asset = getProjectMedia(card.id).cover
  const [primary, secondary] = card.actions

  if (!primary) {
    throw new Error(`Missing primary action for work row: ${card.id}`)
  }

  const metaTextClass = cn(
    "text-[11px] font-medium uppercase leading-[1.5] tracking-[0.1em] lg:tracking-[0.12em]",
    isInk ? "text-white/65" : "text-muted",
  )
  const statusTextClass = cn(
    "flex items-center gap-x-2",
    isInk ? "text-white/80" : "text-ink/80",
  )

  return (
    <article
      data-work-card={card.id}
      className={cn(
        "work-row group relative border-t py-6 md:py-7 lg:py-8",
        isInk ? "border-line-ink" : "border-line",
      )}
    >
      <div className="grid min-w-0 grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-[38fr_62fr] md:items-stretch md:gap-x-8 lg:gap-x-12">
        <ProjectPlate
          asset={asset}
          sizes={sizes}
          tone={tone}
          priority={priority}
          matteClassName={cn(
            isInk
              ? "group-hover:ring-accent-ink/70 group-focus-within:ring-accent-ink/70"
              : "group-hover:ring-accent/60 group-focus-within:ring-accent/60",
          )}
        />

        <div className="flex min-w-0 flex-col md:h-full">
          <div className="flex flex-col items-start gap-y-1.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-5">
            <p className={metaTextClass}>
              <span
                aria-hidden="true"
                className={cn(
                  "tabular-nums",
                  isInk ? "text-white/55" : "text-muted",
                )}
              >
                {card.index}
              </span>
              <span aria-hidden="true" className="mx-2 opacity-50">
                /
              </span>
              <span>{card.category}</span>
            </p>
            <p className={cn(metaTextClass, statusTextClass)}>
              <StatusMark kind={card.status.kind} tone={tone} />
              <span>{card.status.label}</span>
            </p>
          </div>

          <h3
            className={cn(
              "mt-2.5 font-display text-[clamp(1.75rem,2.9vw,2.375rem)] font-normal leading-[1.08] tracking-[-0.02em] underline-offset-[6px] decoration-1 group-hover:underline group-focus-within:underline",
              isInk
                ? "text-white decoration-accent-ink/80"
                : "text-ink decoration-accent/70",
            )}
          >
            {primary.external ? (
              <a
                href={primary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-control after:absolute after:inset-0 after:z-10 focus-visible:outline-offset-4"
              >
                {card.title}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : (
              <Link
                href={primary.href}
                className="rounded-control after:absolute after:inset-0 after:z-10 focus-visible:outline-offset-4"
              >
                {card.title}
              </Link>
            )}
          </h3>

          <p
            className={cn(
              "mt-2.5 max-w-[62ch] text-[15px] leading-[1.6] sm:text-base",
              isInk ? "text-white/70" : "text-muted",
            )}
          >
            {card.deck}
          </p>

          <div
            className={cn(
              "mt-4 border-t pt-3",
              isInk ? "border-line-ink" : "border-line",
            )}
          >
            <WorkMeta meta={card.meta} tone={tone} />
          </div>

          <div className="relative z-20 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
            <ActionLink
              action={primary}
              cardTitle={card.title}
              tone={tone}
              variant="primary"
            />
            {secondary ? (
              <ActionLink
                action={secondary}
                cardTitle={card.title}
                tone={tone}
                variant="secondary"
              />
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}
