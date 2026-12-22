import { WorkRow } from "@/components/work-row"
import { cn } from "@/lib/utils"
import { workCards, type WorkCard as WorkCardData, type WorkCardTone } from "@/lib/work-cards"

const PLATE_SIZES =
  "(min-width: 1320px) 448px, (min-width: 1024px) calc((100vw - 144px) * 0.38), (min-width: 768px) calc((100vw - 96px) * 0.38), calc(100vw - 60px)"

export interface WorkGalleryProps {
  tone?: WorkCardTone
  /** Prioritise the first row image when it is above the fold. */
  priorityLead?: boolean
}

function formatIndexRange(cards: readonly WorkCardData[]) {
  if (cards.length === 0) return ""
  const first = cards[0].index
  const last = cards[cards.length - 1].index
  return cards.length === 1 ? first : `${first} / ${last}`
}

function GalleryList({
  cards,
  tone,
  priorityFirst = false,
}: {
  cards: readonly WorkCardData[]
  tone: WorkCardTone
  priorityFirst?: boolean
}) {
  return (
    <div
      className={cn(
        "border-b",
        tone === "ink" ? "border-line-ink" : "border-line",
      )}
    >
      {cards.map((card, index) => (
        <WorkRow
          key={card.id}
          card={card}
          tone={tone}
          sizes={PLATE_SIZES}
          priority={priorityFirst && index === 0}
        />
      ))}
    </div>
  )
}

/**
 * Single-column editorial work ledger shared by the homepage Selected Work
 * section and the /projects index: case studies in one ruled group followed by
 * the open-source entries in a second group. Each page keeps its own tone.
 * Section headings stay in the DOM for heading order and anchor links.
 */
export function WorkGallery({
  tone = "ink",
  priorityLead = false,
}: WorkGalleryProps) {
  const isInk = tone === "ink"
  const caseStudyCards = workCards.filter(
    (card) => card.group === "case-study",
  )
  const openSourceCards = workCards.filter(
    (card) => card.group === "open-source",
  )

  const labelClass = cn(
    "text-[11px] font-medium uppercase tracking-[0.14em]",
    isInk ? "text-white/60" : "text-muted",
  )
  const countClass = cn(
    "text-[11px] uppercase tabular-nums tracking-[0.14em]",
    isInk ? "text-white/55" : "text-muted",
  )
  const dividerClass = cn(
    "border-t pb-3 pt-5",
    isInk ? "border-line-ink" : "border-line",
  )

  return (
    <div className="space-y-14 lg:space-y-16">
      <section
        id="case-studies"
        aria-labelledby="case-studies-heading"
        className="scroll-mt-24"
      >
        <div
          className={cn(
            "flex items-center justify-between gap-4",
            dividerClass,
          )}
        >
          <h2 id="case-studies-heading" className={labelClass}>
            Case studies
          </h2>
          <p aria-hidden="true" className={countClass}>
            {formatIndexRange(caseStudyCards)}
          </p>
        </div>
        <GalleryList
          cards={caseStudyCards}
          tone={tone}
          priorityFirst={priorityLead}
        />
      </section>

      <section
        id="open-source"
        aria-labelledby="open-source-heading"
        className="scroll-mt-24"
      >
        <div
          className={cn(
            "flex items-center justify-between gap-4",
            dividerClass,
          )}
        >
          <h2 id="open-source-heading" className={labelClass}>
            Open source &amp; experiments
          </h2>
          <p aria-hidden="true" className={countClass}>
            {formatIndexRange(openSourceCards)}
          </p>
        </div>
        <GalleryList cards={openSourceCards} tone={tone} />
      </section>
    </div>
  )
}
