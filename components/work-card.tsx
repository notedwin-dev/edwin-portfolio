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

export interface WorkCardProps {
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
          isInk ? "border-white/70" : "border-muted",
        )}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-2 w-2 shrink-0 rounded-full border-[1.5px]",
        isInk ? "border-white/75" : "border-muted",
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

  return (
    <dl
      className={cn(
        "grid grid-cols-1 gap-x-6 gap-y-3 border-t pt-4 md:min-h-[8.875rem] lg:grid-cols-2 lg:min-h-[6.6875rem] min-[1200px]:min-h-[5.3125rem]",
        isInk ? "border-line-ink" : "border-line",
      )}
    >
      <div className="min-w-0">
        <dt
          className={cn(
            "text-[11px] font-medium uppercase tracking-[0.14em]",
            isInk ? "text-white/60" : "text-muted",
          )}
        >
          Role
        </dt>
        <dd
          className={cn(
            "mt-1 text-[14px] leading-[1.625]",
            isInk ? "text-white/80" : "text-ink/80",
          )}
        >
          {meta.role}
        </dd>
      </div>
      <div className="min-w-0">
        <dt
          className={cn(
            "text-[11px] font-medium uppercase tracking-[0.14em]",
            isInk ? "text-white/60" : "text-muted",
          )}
        >
          Stack
        </dt>
        <dd
          className={cn(
            "mt-1 break-words text-[14px] leading-[1.625]",
            isInk ? "text-white/80" : "text-ink/80",
          )}
        >
          {meta.stack}
        </dd>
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
      className="h-3.5 w-3.5 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px] motion-safe:group-focus-within:translate-x-[3px]"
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
        "inline-flex min-h-11 items-center gap-2 rounded-control border px-3 text-[14px] font-medium transition-colors sm:px-4",
        isInk
          ? "border-white/25 text-white hover:border-white hover:bg-white hover:text-ink"
          : "border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white",
      )
    : cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-control text-[14px] font-medium transition-colors",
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
 * Equal-weight gallery card used by the homepage Selected Work section (ink
 * tone) and the /projects index (paper tone). Every card shares the same
 * 16:10 plate, status, title, description, role/stack and action anatomy; the
 * stretched title link covers the whole card and secondary actions sit above
 * it in the stacking order.
 */
export function WorkCard({
  card,
  tone = "ink",
  sizes,
  priority = false,
}: WorkCardProps) {
  const isInk = tone === "ink"
  const asset = getProjectMedia(card.id).cover
  const [primary, secondary] = card.actions

  if (!primary) {
    throw new Error(`Missing primary action for work card: ${card.id}`)
  }

  return (
    <article
      data-work-card={card.id}
      className="work-card group relative grid min-w-0 grid-rows-[repeat(5,auto)] md:row-span-5 md:h-full md:grid-rows-subgrid"
    >
      <ProjectPlate
        asset={asset}
        sizes={sizes}
        tone={tone}
        priority={priority}
        matteClassName={cn(
          isInk
            ? "group-hover:ring-accent-ink/70 group-focus-within:ring-accent-ink/70"
            : "group-hover:ring-accent/50 group-focus-within:ring-accent/50",
        )}
      />
      <div className="pt-5">
        <p
          className={cn(
            "flex min-h-[1.5rem] flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium uppercase leading-relaxed tracking-[0.08em] lg:text-xs lg:tracking-[0.12em]",
            isInk ? "text-white/75" : "text-muted",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "tabular-nums",
              isInk ? "text-white/55" : "text-muted",
            )}
          >
            {card.index}
          </span>
          <StatusMark kind={card.status.kind} tone={tone} />
          <span>{card.status.label}</span>
        </p>

        <h3
          className={cn(
            "mt-3 font-display text-[28px] font-normal leading-[1.08] tracking-[-0.02em] underline-offset-[6px] decoration-1 group-hover:underline group-focus-within:underline sm:text-[30px] lg:text-[32px]",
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
              className="rounded-control after:absolute after:inset-0 after:z-0 focus-visible:outline-offset-4"
            >
              {card.title}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ) : (
            <Link
              href={primary.href}
              className="rounded-control after:absolute after:inset-0 after:z-0 focus-visible:outline-offset-4"
            >
              {card.title}
            </Link>
          )}
        </h3>
      </div>

      <p
        className={cn(
          "mt-3 max-w-[60ch] text-[15px] leading-[1.6] sm:text-base md:min-h-[6rem] lg:min-h-[4.5rem] xl:min-h-[3rem]",
          isInk ? "text-white/70" : "text-muted",
        )}
      >
        {card.deck}
      </p>

      <div className="mt-5">
        <WorkMeta meta={card.meta} tone={tone} />
      </div>

      <div className="relative z-10 flex flex-wrap items-center gap-x-3 gap-y-2 self-end pt-5 sm:gap-x-5">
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
    </article>
  )
}
