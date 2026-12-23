import {
  Activity,
  Boxes,
  LayoutDashboard,
  LayoutTemplate,
  Server,
  Share2,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type {
  ContributionCard,
  ContributionIcon,
  ContributionSplit,
} from "@/lib/case-studies";

const CONTRIBUTION_ICONS: Record<ContributionIcon, LucideIcon> = {
  layout: LayoutTemplate,
  share: Share2,
  admin: LayoutDashboard,
  business: Boxes,
  smartphone: Smartphone,
  activity: Activity,
  server: Server,
};

const EYEBROW_CLASS =
  "text-[12px] font-semibold uppercase tracking-[0.14em] text-muted";

function ContributionLink({
  link,
}: {
  link: NonNullable<ContributionCard["link"]>;
}) {
  return (
    <a
      href={link.href}
      className="mt-2 inline-flex min-h-11 items-center rounded-lg text-[13.5px] font-semibold text-accent underline decoration-accent/40 decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
    >
      {link.label}
    </a>
  );
}

/**
 * Visual contribution summary for company and team case studies: compact
 * result stats, three stage cards and icon-led feature cards instead of long
 * bullet rows. Server-compatible.
 */
export function VisualContributions({
  contributions,
}: {
  contributions: ContributionSplit;
}) {
  const visuals = contributions.visuals;
  if (!visuals) return null;

  return (
    <div className="space-y-8 sm:space-y-9">
      <ul
        aria-label="Results with the team"
        className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4"
      >
        {visuals.stats.map((stat) => (
          <li
            key={stat.label}
            className="min-w-0 bg-surface px-4 py-4 sm:py-5"
          >
            <p className="text-[24px] font-semibold leading-none tabular-nums tracking-[-0.02em] text-ink sm:text-[26px]">
              {stat.value}
            </p>
            <p className="mt-2 text-[13px] font-medium leading-[1.4] text-ink">
              {stat.label}
            </p>
            {stat.detail && (
              <p className="mt-1 text-[12px] leading-[1.45] text-muted">
                {stat.detail}
              </p>
            )}
          </li>
        ))}
      </ul>

      <section
        aria-labelledby="contribution-stages-heading"
        className="space-y-3"
      >
        <h3 id="contribution-stages-heading" className={EYEBROW_CLASS}>
          {visuals.stages.heading}
        </h3>
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {visuals.stages.items.map((stage) => (
            <li
              key={stage.dates}
              className="min-w-0 rounded-xl border border-line bg-surface p-4"
            >
              <p className="text-[12px] font-medium leading-snug tabular-nums text-muted">
                {stage.dates}
              </p>
              <p className="mt-1.5 text-[14.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                {stage.title}
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-ink/75">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="contribution-cards-heading"
        className="space-y-3"
      >
        <h3 id="contribution-cards-heading" className={EYEBROW_CLASS}>
          {visuals.cards.heading}
        </h3>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {visuals.cards.items.map((card, index) => {
            const Icon = CONTRIBUTION_ICONS[card.icon];
            const isFeatured = index === 0;
            return (
              <li
                key={card.title}
                className={isFeatured ? "min-w-0 sm:col-span-2" : "min-w-0"}
              >
                <div className="flex h-full flex-col rounded-xl border border-line bg-surface p-4 sm:p-5">
                  <div className="flex items-start gap-3.5">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-ink"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                        {card.title}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink/75">
                        {card.body}
                      </p>
                      {card.link && <ContributionLink link={card.link} />}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
