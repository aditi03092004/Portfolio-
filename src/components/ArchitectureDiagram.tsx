import { ArrowDown, Cpu } from "lucide-react";
import { ArchitectureLayer } from "../data/projects";

interface ArchitectureDiagramProps {
  layers: ArchitectureLayer[];
}

const tagStyles: Record<string, string> = {
  Implemented: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
  Proposed: "bg-violet-500/10 text-violet-300 border-violet-500/25",
  Core: "bg-blue-500/10 text-blue-300 border-blue-500/25",
};

export default function ArchitectureDiagram({ layers }: ArchitectureDiagramProps) {
  return (
    <section className="surface-card rounded-2xl p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-blue-400" />
          System Architecture Diagram
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span className="px-2 py-0.5 rounded border bg-emerald-500/10 text-emerald-300 border-emerald-500/25">
            Implemented
          </span>
          <span className="px-2 py-0.5 rounded border bg-violet-500/10 text-violet-300 border-violet-500/25">
            Proposed
          </span>
          <span className="px-2 py-0.5 rounded border bg-blue-500/10 text-blue-300 border-blue-500/25">
            Core
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {layers.map((layer, layerIdx) => (
          <div key={layer.layerName}>
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 sm:p-5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
                {layer.layerName}
              </p>

              <div
                className={`grid grid-cols-1 gap-3 ${
                  layer.nodes.length === 2
                    ? "sm:grid-cols-2"
                    : layer.nodes.length >= 3
                    ? "sm:grid-cols-3"
                    : ""
                }`}
              >
                {layer.nodes.map((node) => (
                  <div
                    key={node.title}
                    className="rounded-xl border border-slate-800 bg-[#0B1126]/90 p-3.5 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display font-semibold text-sm text-white">
                        {node.title}
                      </p>
                      {node.tag && (
                        <span
                          className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-mono border ${
                            tagStyles[node.tag] || tagStyles.Core
                          }`}
                        >
                          {node.tag}
                        </span>
                      )}
                    </div>
                    {node.subtitle && (
                      <p className="text-xs text-slate-400">{node.subtitle}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {layerIdx < layers.length - 1 && (
              <div className="flex justify-center py-1.5" aria-hidden="true">
                <div className="w-7 h-7 rounded-full border border-slate-800 bg-slate-950 flex items-center justify-center text-blue-400">
                  <ArrowDown className="w-3.5 h-3.5" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
