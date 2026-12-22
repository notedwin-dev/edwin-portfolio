import { WorkCard } from "@/components/work-card"
import { cn } from "@/lib/utils"
import {
  getWorkCard,
  workCards,
  type WorkCardTone,
} from "@/lib/work-cards"

const PLATE_SIZES = {
  lead: "(min-width: 1320px) 1200px, (min-width: 1024px) calc(100vw - 96px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)",
  featureWide:
    "(min-width: 1320px) 700px, (min-width: 1024px) calc((100vw - 160px) * 0.58), calc(100vw - 40px)",
  featureNarrow:
    "(min-width: 1320px) 490px, (min-width: 1024px) calc((100vw - 160px) * 0.42), calc(100vw - 40px)",
  archive:
    "(min-width: 1320px) 760px, (min-width: 1024px) calc((100vw - 224px) * 0.66), calc(100vw - 40px)",
  compact:
    "(min-width: 1320px) 590px, (min-width: 1024px) calc((100vw - 128px) * 0.5), calc(100vw - 40px)",
} as const

export interface WorkGalleryProps {
  tone?: WorkCardTone
  /** Prioritise the lead plate image when it is above the fold. */
  priorityLead?: boolean
}

/**
 * Ordered, tiered gallery shared by the homepage Selected Work section and
 * the /projects index: lead product, paired features with the second offset,
 * full-width archive band, then two compact open-source cards.
 */
export function WorkGallery({
  tone = "ink",
  priorityLead = false,
}: WorkGalleryProps) {
  const isInk = tone === "ink"
  const lead = getWorkCard("zenfinance")
  const aimis = getWorkCard("aimis")
  const sudu = getWorkCard("sudu-ai")
  const archive = getWorkCard("miss-valentina")
  const openSource = workCards.filter(
    (card) => card.group === "open-source",
  )

  return (
    <div>
      <section
        id="case-studies"
        aria-label="Case studies"
        className="scroll-mt-24 space-y-12 sm:space-y-14 lg:space-y-20"
      >
        <WorkCard
          card={lead}
          tone={tone}
          sizes={PLATE_SIZES.lead}
          priority={priorityLead}
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12 lg:gap-y-16">
          <div className="min-w-0 md:col-span-7">
            <WorkCard
              card={aimis}
              tone={tone}
              sizes={PLATE_SIZES.featureWide}
            />
          </div>
          <div className="min-w-0 md:col-span-5 lg:mt-20">
            <WorkCard
              card={sudu}
              tone={tone}
              sizes={PLATE_SIZES.featureNarrow}
            />
          </div>
        </div>

        <WorkCard card={archive} tone={tone} sizes={PLATE_SIZES.archive} />
      </section>

      <section
        id="open-source"
        aria-labelledby="open-source-label"
        className="mt-16 scroll-mt-24 lg:mt-20"
      >
        <div
          className={cn(
            "flex items-center justify-between gap-4 border-t pt-6",
            isInk ? "border-line-ink" : "border-line",
          )}
        >
          <p
            id="open-source-label"
            className={cn(
              "text-[11px] font-medium uppercase tracking-[0.14em]",
              isInk ? "text-white/50" : "text-muted",
            )}
          >
            Open source &amp; experiments
          </p>
          <p
            aria-hidden="true"
            className={cn(
              "text-[11px] uppercase tabular-nums tracking-[0.14em]",
              isInk ? "text-white/55" : "text-muted",
            )}
          >
            05 / 06
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12 lg:mt-10 lg:gap-y-16">
          {openSource.map((card) => (
            <div key={card.id} className="min-w-0 md:col-span-6">
              <WorkCard card={card} tone={tone} sizes={PLATE_SIZES.compact} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
