import { ArrowDown, Layers } from "lucide-react";
import type { ArchitectureFlow } from "@/lib/case-studies";

export function ArchitectureFlowDiagram({
  flow,
  studyName,
}: {
  flow: ArchitectureFlow;
  studyName: string;
}) {
  return (
    <figure className="rounded-2xl border border-gray-800 bg-gray-950/70 p-4 sm:p-6">
      <div className="mb-2.5 flex items-center gap-2.5 sm:mb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-800 bg-gray-900 text-gray-300 sm:h-8 sm:w-8">
          <Layers className="h-4 w-4" aria-hidden="true" />
        </span>
        <h3 className="text-base font-semibold text-white sm:text-lg">
          Architecture flow
        </h3>
      </div>
      <figcaption className="max-w-3xl text-[13px] leading-relaxed text-gray-400 sm:text-sm">
        {flow.summary}
      </figcaption>

      <ol
        className="mt-5 sm:mt-6"
        aria-label={`${studyName} architecture layers, top to bottom`}
      >
        {flow.layers.map((layer, layerIndex) => (
          <li key={layer.label}>
            <div className="grid gap-3 rounded-xl border border-gray-800 bg-gray-900/60 p-3.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-4 sm:p-4">
              <div className="flex items-center gap-2.5 border-b border-gray-800/70 pb-2.5 sm:block sm:border-b-0 sm:pb-0">
                <span
                  className="inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-gray-800 bg-black/50 px-1.5 font-mono text-[10px] text-gray-500"
                  aria-hidden="true"
                >
                  {String(layerIndex + 1).padStart(2, "0")}
                </span>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400 sm:mt-2 sm:text-xs sm:tracking-wide">
                  {layer.label}
                </h4>
              </div>
              <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                {layer.nodes.map((node) => (
                  <li
                    key={node.title}
                    className="rounded-lg border border-gray-800/90 bg-black/50 p-3 sm:p-3.5"
                  >
                    <p className="text-sm font-semibold leading-snug text-white">
                      {node.title}
                    </p>
                    {node.description && (
                      <p className="mt-1.5 text-[13px] leading-relaxed text-gray-400 sm:text-sm">
                        {node.description}
                      </p>
                    )}
                    {node.items && node.items.length > 0 && (
                      <ul className="mt-2.5 space-y-1.5 border-t border-gray-800/80 pt-2.5">
                        {node.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[12.5px] leading-relaxed text-gray-400 sm:text-[13px]"
                          >
                            <span
                              className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gray-600"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            {layerIndex < flow.layers.length - 1 && (
              <div
                className="mx-auto my-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-gray-800 bg-gray-900/80 text-gray-500 sm:my-2"
                aria-hidden="true"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </div>
            )}
          </li>
        ))}
      </ol>

      {flow.notes.length > 0 && (
        <ul className="mt-4 space-y-2 border-t border-gray-800 pt-3.5 sm:mt-5 sm:pt-4">
          {flow.notes.map((note) => (
            <li
              key={note}
              className="flex items-start gap-2.5 text-[13px] leading-relaxed text-gray-400 sm:text-sm"
            >
              <span
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gray-600"
                aria-hidden="true"
              />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
