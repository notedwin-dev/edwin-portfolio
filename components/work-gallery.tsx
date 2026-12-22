import { WorkCard } from "@/components/work-card"
import { cn } from "@/lib/utils"
import { workCards, type WorkCard as WorkCardData, type WorkCardTone } from "@/lib/work-cards"

const PLATE_SIZES =
  "(min-width: 1320px) 568px, (min-width: 1024px) calc(50vw - 76px), (min-width: 768px) calc(50vw - 68px), calc(100vw - 60px)"

export interface WorkGalleryProps {
  tone?: WorkCardTone
  /** Prioritise the first card image when it is above the fold. */
  priorityLead?: boolean
}

function formatIndexRange(cards: readonly WorkCardData[]) {
  if (cards.length === 0) return ""
  const first = cards[0].index
  const last = cards[cards.length - 1].index
  return cards.length === 1 ? first : `${first} / ${last}`
}

function chunkIntoRows(cards: readonly WorkCardData[]) {
  const rows: WorkCardData[][] = []
  for (let index = 0; index < cards.length; index += 2) {
    rows.push(cards.slice(index, index + 2))
  }
  return rows
}

function GalleryGrid({
  cards,
  tone,
  priorityFirst = false,
}: {
  cards: readonly WorkCardData[]
  tone: WorkCardTone
  priorityFirst?: boolean
}) {
  return (
    <div className="mt-7 space-y-12 lg:mt-8 lg:space-y-16">
      {chunkIntoRows(cards).map((row, rowIndex) => (
        <div
          key={row.map((card) => card.id).join("-")}
          className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:grid-rows-[repeat(5,auto)] md:gap-x-8 md:gap-y-0 lg:gap-x-10"
        >
          {row.map((card, columnIndex) => (
            <WorkCard
              key={card.id}
              card={card}
              tone={tone}
              sizes={PLATE_SIZES}
              priority={priorityFirst && rowIndex === 0 && columnIndex === 0}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

/**
 * Balanced two-column gallery shared by the homepage Selected Work section
 * and the /projects index: case studies in a 2x2 grid followed by the
 * open-source pair in a matching row. Section headings stay in the DOM for
 * heading order and anchor links.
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
    "border-t pt-5",
    isInk ? "border-line-ink" : "border-line",
  )

  return (
    <div className="space-y-16 lg:space-y-20">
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
        <GalleryGrid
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
        <GalleryGrid cards={openSourceCards} tone={tone} />
      </section>
    </div>
  )
}
