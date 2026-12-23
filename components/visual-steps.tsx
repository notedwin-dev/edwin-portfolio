import {
  Calculator,
  ClipboardCheck,
  Clock,
  Database,
  Download,
  EyeOff,
  FileText,
  GitBranch,
  KeyRound,
  LayoutTemplate,
  ListChecks,
  Lock,
  MessageSquare,
  Mic,
  Radio,
  Scale,
  Search,
  Send,
  Server,
  ShieldCheck,
  Trash2,
  Usb,
  UserCheck,
  Zap,
} from "lucide-react";
import type {
  VisualFlow,
  VisualStepIcon,
} from "@/lib/case-studies";
import { cn } from "@/lib/utils";

const STEP_ICONS: Record<VisualStepIcon, typeof Lock> = {
  key: KeyRound,
  lock: Lock,
  shield: ShieldCheck,
  server: Server,
  database: Database,
  mic: Mic,
  clipboard: ClipboardCheck,
  message: MessageSquare,
  scale: Scale,
  user: UserCheck,
  "eye-off": EyeOff,
  clock: Clock,
  trash: Trash2,
  download: Download,
  layout: LayoutTemplate,
  list: ListChecks,
  zap: Zap,
  branch: GitBranch,
  file: FileText,
  calculator: Calculator,
  send: Send,
  radio: Radio,
  usb: Usb,
  search: Search,
};

export function VisualSteps({ flow }: { flow: VisualFlow }) {
  const stepCount = flow.steps.length;
  const gridClass =
    stepCount === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-surface">
      <figcaption className="border-b border-line px-5 py-5 sm:px-6">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
          Step by step
        </p>
        <h3 className="mt-1.5 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[20px]">
          {flow.title}
        </h3>
        {flow.summary && (
          <p className="mt-2 max-w-[56ch] text-[15px] leading-[1.65] text-muted sm:text-[16px]">
            {flow.summary}
          </p>
        )}
      </figcaption>
      <ol
        className={cn(
          "grid auto-rows-fr grid-cols-1 gap-px bg-line",
          gridClass,
        )}
      >
        {flow.steps.map((step, index) => {
          const Icon = STEP_ICONS[step.icon];
          const spansTrailingRow =
            stepCount >= 5 &&
            stepCount % 2 === 1 &&
            index === stepCount - 1;
          return (
            <li
              key={`${index}-${step.title}`}
              className={cn(
                "min-w-0 bg-surface p-5 sm:p-6",
                spansTrailingRow && "sm:col-span-2",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-ink"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span
                  className="text-[12px] font-semibold tabular-nums tracking-[0.14em] text-muted"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-4 text-[16px] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[17px]">
                {step.title}
              </p>
              <p className="mt-2 text-[14px] leading-[1.65] text-ink/75 sm:text-[15px]">
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
