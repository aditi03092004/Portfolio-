import { BookOpen, Calendar, FileBadge2, FileText, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { researchData } from "../data/research";

export default function ResearchSection() {
  return (
    <section id="research" className="py-24 sm:py-28 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Research & Publications"
            title="Academic Research & Published Work"
            description="Published IJERT research paper connected to the Smart Admission ERP System. Unverified metadata fields remain clearly marked for confirmation."
          />
        </Reveal>

        <div className="space-y-8">
          {researchData.map((paper) => (
            <Reveal key={paper.id}>
              <article className="surface-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-violet-500/15 text-violet-300 border border-violet-500/25">
                    <BookOpen className="w-3.5 h-3.5" />
                    {paper.journalName}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    {paper.publicationDate}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  {paper.paperTitle}
                </h3>

                <p className="mt-2 text-xs font-mono text-slate-400">
                  {paper.volumeIssueDoi}
                </p>

                {/* Abstract */}
                <div className="mt-6 rounded-xl border border-slate-800/80 bg-slate-950/60 p-5">
                  <h4 className="text-[11px] font-mono uppercase tracking-widest text-blue-300 mb-2">
                    Abstract
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {paper.abstract}
                  </p>
                </div>

                {/* Problem, Solution, Contributions */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5">
                    <h4 className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-2.5">
                      Research Problem
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {paper.researchProblem}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5">
                    <h4 className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-2.5">
                      Proposed Solution
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {paper.proposedSolution}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5">
                    <h4 className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-2.5">
                      Key Contributions
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-300">
                      {paper.researchContributions.map((contrib, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                          <span>{contrib}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 pt-5 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {paper.pdfUrl && !paper.isPdfPlaceholder ? (
                      <a
                        href={paper.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
                      >
                        <FileText className="w-4 h-4" />
                        Read PDF Paper
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-950/60 text-slate-400 text-xs font-mono">
                        <FileText className="w-3.5 h-3.5 text-slate-500" />
                        PDF Link: Pending upload
                      </span>
                    )}

                    {paper.certificateImage ? (
                      <a
                        href={paper.certificateImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-700 bg-slate-900 text-slate-200 text-sm hover:border-slate-500"
                      >
                        <FileBadge2 className="w-4 h-4 text-violet-400" />
                        Publication Certificate
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-950/60 text-slate-400 text-xs font-mono">
                        <FileBadge2 className="w-3.5 h-3.5 text-slate-500" />
                        Certificate: Pending upload
                      </span>
                    )}
                  </div>

                  <Link
                    to={`/projects/${paper.relatedProjectSlug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>View Related Smart ERP Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
