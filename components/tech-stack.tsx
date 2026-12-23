import {
  Hash,
  KeyRound,
  Layers,
  Lock,
  Radio,
  ShieldCheck,
  Smartphone,
  Usb,
} from "lucide-react";
import { TECH_BRAND_PATHS } from "@/lib/tech-brand-icons";
import {
  getTechIcon,
  type TechFallbackIconKey,
} from "@/lib/tech-icons";
import { cn } from "@/lib/utils";

const FALLBACK_ICONS: Record<TechFallbackIconKey, typeof Lock> = {
  lock: Lock,
  "key-round": KeyRound,
  "shield-check": ShieldCheck,
  hash: Hash,
  smartphone: Smartphone,
  radio: Radio,
  usb: Usb,
  layers: Layers,
};

export function TechIcon({
  technology,
  className,
}: {
  technology: string;
  className?: string;
}) {
  const spec = getTechIcon(technology);
  const iconClass = cn("h-[18px] w-[18px] shrink-0", className);

  if (spec.kind === "brand") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={iconClass}
      >
        <path d={TECH_BRAND_PATHS[spec.id]} />
      </svg>
    );
  }

  const Icon = FALLBACK_ICONS[spec.id];
  return (
    <Icon
      className={iconClass}
      strokeWidth={1.75}
      aria-hidden="true"
      focusable="false"
    />
  );
}

export function TechStackList({ technologies }: { technologies: string[] }) {
  return (
    <ul
      className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8"
      aria-label="Technologies used"
    >
      {technologies.map((technology) => (
        <li
          key={technology}
          className="flex min-h-11 min-w-0 items-center gap-3 border-b border-line py-3 lg:py-3.5"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink"
            aria-hidden="true"
          >
            <TechIcon technology={technology} />
          </span>
          <span className="min-w-0 break-words text-[15px] leading-snug text-ink/85 sm:text-[16px]">
            {technology}
          </span>
        </li>
      ))}
    </ul>
  );
}
