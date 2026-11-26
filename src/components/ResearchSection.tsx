import { BookOpen, Calendar, FileBadge2, FileText, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import { researchData } from "../data/research";

export default function ResearchSection() {
  return (
    <section id="research" className="py-20 sm:py-24 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Research & Publications"
          title="Academic Research & Published Work"
          description="Published IJERT research work connected to the Smart Admission ERP System. Unverified metadata fields are clearly marked editable."
        />

        <div className="space-y-8">
          {researchData.map((paper) => (
            <article
              key={paper.id}
              className="rounded-2xl border border-slate-800/80 bg-[#0A0F24]/95 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-violet-500/15 text-violet-300 border border-violet-500/30">
                  <BookOpen className="w-3.5 h-3.5" />
                  {paper.journalName}
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-blue-400" />
                  {paper.publicationDate}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                {paper.paperTitle}
              </h3>

              <p className="mt-2 text-xs font-mono text-amber-300/90 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {paper.volumeIssueDoi}
              </p>

              {/* Abstract */}
              <div className="mt-6 rounded-xl border border-slate-800/80 bg-slate-900/50 p-5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-blue-300 mb-2">
                  Abstract
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {paper.abstract}
                </p>
              </div>

              {/* Problem, Solution, Contributions */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="rounded-xl border border-slate-800/70 bg-slate-900/35 p-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Research Problem
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {paper.researchProblem}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800/70 bg-slate-900/35 p-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Proposed Solution
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {paper.proposedSolution}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800/70 bg-slate-900/35 p-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Research Contributions
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-300">
                    {paper.researchContributions.map((contrib, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                        <span>{contrib}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions & Certificate Slot */}
              <div className="mt-6 pt-5 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {paper.pdfUrl && !paper.isPdfPlaceholder ? (
                    <a
                      href={paper.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      Read PDF Paper
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-slate-700 bg-slate-900/50 text-slate-400 text-xs font-mono">
                      <FileText className="w-4 h-4 text-slate-500" />
                      PDF Link: Editable Placeholder (src/data/research.ts)
                    </span>
                  )}

                  {paper.certificateImage ? (
                    <a
                      href={paper.certificateImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-200 text-sm hover:border-slate-500"
                    >
                      <FileBadge2 className="w-4 h-4 text-violet-400" />
                      View Publication Certificate
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-slate-700 bg-slate-900/50 text-slate-400 text-xs font-mono">
                      <FileBadge2 className="w-4 h-4 text-slate-500" />
                      Publication Certificate: Editable Slot
                    </span>
                  )}
                </div>

                <Link
                  to={`/projects/${paper.relatedProjectSlug}`}
                  className="text-sm font-medium text-blue-400 hover:text-blue-300 underline underline-offset-4"
                >
                  View Related Smart ERP Project →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
