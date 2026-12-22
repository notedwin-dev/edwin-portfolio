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
  meta: NonNullable<WorkCardData["meta"]>
  tone: WorkCardTone
}) {
  const isInk = tone === "ink"

  return (
    <dl
      className={cn(
        "grid grid-cols-1 gap-x-6 gap-y-3 border-t pt-4 sm:grid-cols-2",
        isInk ? "border-line-ink" : "border-line",
      )}
    >
      <div className="min-w-0">
        <dt
          className={cn(
            "text-[11px] font-medium uppercase tracking-[0.14em]",
            isInk ? "text-white/55" : "text-muted",
          )}
        >
          Role
        </dt>
        <dd
          className={cn(
            "mt-1 text-[14px] leading-relaxed",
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
            isInk ? "text-white/55" : "text-muted",
          )}
        >
          Stack
        </dt>
        <dd
          className={cn(
            "mt-1 text-[14px] leading-relaxed",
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
        "inline-flex min-h-11 items-center gap-2 rounded-control border px-4 text-[14px] font-medium transition-colors",
        isInk
          ? "border-white/25 text-white hover:border-white hover:bg-white hover:text-ink"
          : "border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white",
      )
    : cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-control text-[14px] font-medium transition-colors",
        isInk ? "text-white/70 hover:text-white" : "text-muted hover:text-ink",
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
 * Editorial gallery card used by the homepage Selected Work section (ink tone)
 * and the /projects index (paper tone). The title carries a stretched link over
 * the plate and copy; secondary actions sit above it in the stacking order.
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

  const statusRow = (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium uppercase leading-relaxed tracking-[0.12em]",
        isInk ? "text-white/70" : "text-muted",
      )}
    >
      <span
        aria-hidden="true"
        className={cn("tabular-nums", isInk ? "text-white/55" : "text-muted")}
      >
        {card.index}
      </span>
      <StatusMark kind={card.status.kind} tone={tone} />
      <span>{card.status.label}</span>
    </p>
  )

  const titleSize =
    card.tier === "lead"
      ? "text-[32px] leading-[1.02] tracking-[-0.025em] sm:text-[38px] lg:text-[44px]"
      : card.tier === "archive"
        ? "text-[28px] leading-[1.05] tracking-[-0.02em] sm:text-[32px] lg:text-[34px]"
        : card.tier === "compact"
          ? "text-[24px] leading-[1.08] tracking-[-0.02em]"
          : "text-[26px] leading-[1.06] tracking-[-0.02em] sm:text-[30px] lg:text-[32px]"

  const titleLinkClass =
    "rounded-control after:absolute after:inset-0 after:z-0 focus-visible:outline-offset-4"

  const title = (
    <h3
      className={cn(
        "font-display font-normal group-hover:underline group-focus-within:underline underline-offset-[6px] decoration-1",
        titleSize,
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
          className={titleLinkClass}
        >
          {card.title}
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      ) : (
        <Link href={primary.href} className={titleLinkClass}>
          {card.title}
        </Link>
      )}
    </h3>
  )

  const deck = (
    <p
      className={cn(
        "mt-3 max-w-[50ch] leading-relaxed",
        isInk ? "text-white/70" : "text-muted",
        card.tier === "compact"
          ? "text-[15px] sm:text-base"
          : "text-[15px] sm:text-base lg:text-[17px]",
      )}
    >
      {card.deck}
    </p>
  )

  const actions = (
    <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-2">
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
  )

  const matteHover = cn(
    "transition-[box-shadow] duration-300",
    isInk
      ? "group-hover:ring-accent-ink/70 group-focus-within:ring-accent-ink/70"
      : "group-hover:ring-accent/50 group-focus-within:ring-accent/50",
  )

  if (card.tier === "archive") {
    return (
      <article
        className={cn(
          "work-card group relative min-w-0 scroll-mt-24 rounded-plate p-6 lg:p-8",
          isInk ? "bg-ink-2 text-white" : "bg-stone text-ink",
        )}
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            {statusRow}
            <div className="mt-4">{title}</div>
            {deck}
            <div className="mt-6">{actions}</div>
          </div>
          <div className="pointer-events-none min-w-0 lg:col-span-8">
            <ProjectPlate
              asset={asset}
              sizes={sizes}
              tone={tone}
              matteClassName={matteHover}
            />
          </div>
        </div>
      </article>
    )
  }

  if (card.tier === "lead") {
    return (
      <article className="work-card group relative min-w-0">
        <ProjectPlate
          asset={asset}
          sizes={sizes}
          tone={tone}
          priority={priority}
          matteClassName={matteHover}
        />
        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-7 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            {statusRow}
            <div className="mt-4">{title}</div>
            {deck}
          </div>
          <div className="min-w-0 lg:col-span-5">
            {card.meta ? <WorkMeta meta={card.meta} tone={tone} /> : null}
            <div className={card.meta ? "mt-5" : undefined}>{actions}</div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="work-card group relative min-w-0">
      <ProjectPlate
        asset={asset}
        sizes={sizes}
        tone={tone}
        priority={priority}
        matteClassName={matteHover}
      />
      <div className={card.tier === "compact" ? "mt-5" : "mt-5 lg:mt-6"}>
        {statusRow}
        <div className="mt-3">{title}</div>
        {deck}
        {card.meta ? (
          <div className="mt-5">
            <WorkMeta meta={card.meta} tone={tone} />
          </div>
        ) : null}
        <div className={card.tier === "compact" ? "mt-4" : "mt-5"}>
          {actions}
        </div>
      </div>
    </article>
  )
}
