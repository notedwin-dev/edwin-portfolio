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
    <figure className="rounded-2xl border border-gray-800 bg-gray-950/70 p-5 sm:p-6">
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-800 bg-gray-900 text-gray-300">
          <Layers className="h-4 w-4" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-semibold text-white">Architecture flow</h3>
      </div>
      <figcaption className="max-w-3xl text-sm leading-relaxed text-gray-400">
        {flow.summary}
      </figcaption>

      <ol
        className="mt-6"
        aria-label={`${studyName} architecture layers, top to bottom`}
      >
        {flow.layers.map((layer, layerIndex) => (
          <li key={layer.label}>
            <div className="grid gap-3 rounded-xl border border-gray-800 bg-gray-900/60 p-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-4">
              <div className="flex items-center gap-2 sm:block">
                <span
                  className="font-mono text-xs text-gray-500"
                  aria-hidden="true"
                >
                  {String(layerIndex + 1).padStart(2, "0")}
                </span>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-400 sm:mt-1">
                  {layer.label}
                </h4>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {layer.nodes.map((node) => (
                  <li
                    key={node.title}
                    className="rounded-lg border border-gray-800 bg-black/50 p-3.5"
                  >
                    <p className="text-sm font-semibold text-white">
                      {node.title}
                    </p>
                    {node.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-400">
                        {node.description}
                      </p>
                    )}
                    {node.items && node.items.length > 0 && (
                      <ul className="mt-2.5 space-y-1.5 border-t border-gray-800/80 pt-2.5">
                        {node.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-gray-400"
                          >
                            <span
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gray-600"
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
                className="flex items-center justify-center py-2 text-gray-600"
                aria-hidden="true"
              >
                <ArrowDown className="h-4 w-4" />
              </div>
            )}
          </li>
        ))}
      </ol>

      {flow.notes.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-gray-800 pt-4">
          {flow.notes.map((note) => (
            <li
              key={note}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-400"
            >
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-600"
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
