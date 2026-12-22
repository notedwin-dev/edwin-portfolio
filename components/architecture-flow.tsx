import { ArrowDown, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ArchitectureFlow } from "@/lib/case-studies";

const LAYER_TOGGLE_STYLES = `
  .arch-layer-toggle:checked ~ .arch-layer-body { display: block; }
  .arch-layer-toggle:checked + .arch-layer-head .arch-layer-chevron { transform: rotate(180deg); }
  .arch-layer-toggle:focus-visible + .arch-layer-head { outline: 2px solid #2c4bdb; outline-offset: 2px; border-radius: 0.5rem; }
`;

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function nodeGridClass(nodeCount: number) {
  if (nodeCount <= 1) return "grid-cols-1";
  if (nodeCount === 3) return "grid-cols-1 sm:grid-cols-2 md:grid-cols-3";
  return "grid-cols-1 sm:grid-cols-2";
}

export function ArchitectureFlowDiagram({
  flow,
  studyName,
}: {
  flow: ArchitectureFlow;
  studyName: string;
}) {
  const studySlug = slugify(studyName);
  const titleId = `architecture-flow-title-${studySlug}`;

  return (
    <>
      <style>{LAYER_TOGGLE_STYLES}</style>
      <figure
        aria-labelledby={titleId}
        className="min-w-0 border-y border-line py-6 sm:py-8"
      >
        <figcaption>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3
              id={titleId}
              className="text-[20px] font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[22px]"
            >
              Architecture flow
            </h3>
            <span className="text-[13px] text-muted">
              {flow.layers.length}{" "}
              {flow.layers.length === 1 ? "layer" : "layers"}
            </span>
          </div>
          <p className="mt-2.5 max-w-measure text-[15px] leading-relaxed text-muted sm:text-[16px]">
            {flow.summary}
          </p>
        </figcaption>
        <p className="mt-3 text-[13px] leading-relaxed text-muted lg:hidden">
          Tap a layer to show or hide its components.
        </p>

      <ol
        className="mt-5 sm:mt-6"
        aria-label={`${studyName} architecture layers, top to bottom`}
      >
        {flow.layers.map((layer, layerIndex) => {
          const toggleId = `arch-${studySlug}-layer-${layerIndex}`;
          const bodyId = `${toggleId}-body`;
          const nodeCount = layer.nodes.length;

          return (
            <li key={layer.label} className="min-w-0">
              <div className="min-w-0">
                <input
                  type="checkbox"
                  id={toggleId}
                  className="arch-layer-toggle peer sr-only lg:hidden"
                  aria-controls={bodyId}
                />
                <label
                  htmlFor={toggleId}
                  className="arch-layer-head flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg py-1.5 lg:pointer-events-none lg:cursor-default"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-[12px] font-semibold tabular-nums text-ink"
                      aria-hidden="true"
                    >
                      {String(layerIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 text-[15px] font-semibold leading-snug text-ink sm:text-[16px]">
                      {layer.label}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-[12px] text-muted">
                    <span>
                      {nodeCount} {nodeCount === 1 ? "part" : "parts"}
                    </span>
                    <ChevronDown
                      className="arch-layer-chevron h-4 w-4 shrink-0 transition-transform duration-200 lg:hidden"
                      aria-hidden="true"
                    />
                  </span>
                </label>

                <div
                  id={bodyId}
                  className="arch-layer-body hidden pb-4 pl-0 pt-2 peer-checked:block lg:block lg:pb-1 lg:pl-10"
                >
                  <ul className={cn("grid gap-2.5 sm:gap-3", nodeGridClass(nodeCount))}>
                    {layer.nodes.map((node, nodeIndex) => (
                      <li
                        key={node.title}
                        className={cn(
                          "min-w-0 rounded-lg border border-line bg-surface p-3.5 sm:p-4",
                          nodeCount === 3 &&
                            nodeIndex === 2 &&
                            "sm:col-span-2 md:col-span-1",
                        )}
                      >
                        <p className="break-words text-[14px] font-semibold leading-snug text-ink sm:text-[15px]">
                          {node.title}
                        </p>
                        {node.description && (
                          <p className="mt-1.5 break-words text-[13px] leading-relaxed text-muted sm:text-[14px]">
                            {node.description}
                          </p>
                        )}
                        {node.items && node.items.length > 0 && (
                          <ul className="mt-3 space-y-1.5 border-t border-line pt-2.5">
                            {node.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 break-words text-[12.5px] leading-relaxed text-ink/75 sm:text-[13px]"
                              >
                                <span
                                  className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-muted/70"
                                  aria-hidden="true"
                                />
                                <span className="min-w-0">{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {layerIndex < flow.layers.length - 1 && (
                <div
                  className="relative flex h-7 w-7 items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-line" />
                  <ArrowDown className="relative h-3.5 w-3.5 bg-canvas text-muted" />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {flow.notes.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-line pt-4">
          {flow.notes.map((note) => (
            <li
              key={note}
              className="flex items-start gap-2.5 break-words text-[13px] leading-relaxed text-muted sm:text-[14px]"
            >
              <span
                className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-muted/70"
                aria-hidden="true"
              />
              <span className="min-w-0">{note}</span>
            </li>
          ))}
        </ul>
      )}
    </figure>
    </>
  );
}
