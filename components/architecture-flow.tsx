import { ArrowDown, ChevronDown, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ArchitectureFlow } from "@/lib/case-studies";

const LAYER_TOGGLE_STYLES = `
  .arch-layer-toggle:checked ~ .arch-layer-body { display: block; }
  .arch-layer-toggle:checked + .arch-layer-head .arch-layer-chevron { transform: rotate(180deg); }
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

  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-gray-800 bg-gray-950/70 p-4 sm:p-6">
      <style>{LAYER_TOGGLE_STYLES}</style>
      <div className="mb-2.5 flex items-center gap-2.5 sm:mb-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-700 bg-gray-900 text-gray-200">
          <Layers className="h-4 w-4" aria-hidden="true" />
        </span>
        <h3 className="text-base font-semibold text-white sm:text-lg">
          Architecture flow
        </h3>
      </div>
      <figcaption className="max-w-3xl text-[13px] leading-relaxed text-gray-300 sm:text-sm">
        {flow.summary}
      </figcaption>
      <p className="mt-3 text-xs leading-relaxed text-gray-400 lg:hidden">
        Tap a layer to show or hide its components.
      </p>

      <ol
        className="mt-4 sm:mt-6"
        aria-label={`${studyName} architecture layers, top to bottom`}
      >
        {flow.layers.map((layer, layerIndex) => {
          const toggleId = `arch-${studySlug}-layer-${layerIndex}`;
          const nodeCount = layer.nodes.length;
          const nodePreview = layer.nodes.map((node) => node.title).join(" · ");

          return (
            <li key={layer.label}>
              <div className="min-w-0 rounded-xl border border-gray-800 bg-gray-900/60">
                <input
                  type="checkbox"
                  id={toggleId}
                  className="arch-layer-toggle peer sr-only lg:hidden"
                />
                <label
                  htmlFor={toggleId}
                  className="arch-layer-head flex cursor-pointer items-center justify-between gap-3 rounded-xl p-3.5 peer-focus-visible:ring-2 peer-focus-visible:ring-gray-400 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-gray-900 sm:p-4 lg:pointer-events-none lg:cursor-default"
                >
                  <span className="flex min-w-0 items-start gap-2.5">
                    <span
                      className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md border border-gray-700 bg-black/60 px-1.5 font-mono text-[11px] font-medium text-gray-300"
                      aria-hidden="true"
                    >
                      {String(layerIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-gray-100 sm:tracking-wide">
                        {layer.label}
                      </span>
                      <span className="mt-1 block break-words text-xs leading-snug text-gray-400 lg:hidden">
                        {nodeCount === 1
                          ? layer.nodes[0]?.title
                          : `${nodeCount} parts · ${nodePreview}`}
                      </span>
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className="hidden text-xs text-gray-400 lg:inline">
                      {nodeCount} {nodeCount === 1 ? "part" : "parts"}
                    </span>
                    <ChevronDown
                      className="arch-layer-chevron h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 lg:hidden"
                      aria-hidden="true"
                    />
                  </span>
                </label>

                <div className="arch-layer-body hidden border-t border-gray-800/70 p-3.5 peer-checked:block sm:p-4 lg:block">
                  <ul className={cn("grid gap-2.5 sm:gap-3", nodeGridClass(nodeCount))}>
                    {layer.nodes.map((node, nodeIndex) => (
                      <li
                        key={node.title}
                        className={cn(
                          "min-w-0 rounded-lg border border-gray-800 bg-black/50 p-3 sm:p-3.5",
                          nodeCount === 3 &&
                            nodeIndex === 2 &&
                            "sm:col-span-2 md:col-span-1"
                        )}
                      >
                        <p className="break-words text-sm font-semibold leading-snug text-white">
                          {node.title}
                        </p>
                        {node.description && (
                          <p className="mt-1.5 break-words text-[13px] leading-relaxed text-gray-300 sm:text-sm">
                            {node.description}
                          </p>
                        )}
                        {node.items && node.items.length > 0 && (
                          <ul className="mt-2.5 space-y-1.5 border-t border-gray-800 pt-2.5">
                            {node.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 break-words text-[12.5px] leading-relaxed text-gray-300 sm:text-[13px]"
                              >
                                <span
                                  className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gray-400"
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
                  className="mx-auto my-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-gray-700 bg-gray-900/80 text-gray-300 sm:my-2"
                  aria-hidden="true"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {flow.notes.length > 0 && (
        <ul className="mt-4 space-y-2 border-t border-gray-800 pt-3.5 sm:mt-5 sm:pt-4">
          {flow.notes.map((note) => (
            <li
              key={note}
              className="flex items-start gap-2.5 break-words text-[13px] leading-relaxed text-gray-300 sm:text-sm"
            >
              <span
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400"
                aria-hidden="true"
              />
              <span className="min-w-0">{note}</span>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
