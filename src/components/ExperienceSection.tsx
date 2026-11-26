import { Briefcase, Calendar, FileBadge2, Info } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { experienceData, ExperienceType } from "../data/experience";

const typeBadgeStyles: Record<ExperienceType, string> = {
  "Completed Internship": "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "Internship Offer": "bg-blue-500/15 text-blue-300 border-blue-500/30",
  Selection: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  "Virtual Simulation": "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  Placeholder: "bg-amber-500/15 text-amber-300 border-amber-500/30",
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Internships"
          title="Internships, Offers & Programs"
          description="Structured to clearly distinguish completed internships, internship offers, selections, and virtual simulations. Only verified experience should be listed."
        />

        <div className="space-y-6">
          {experienceData.map((exp) => (
            <article
              key={exp.id}
              className={`rounded-2xl border p-6 sm:p-8 ${
                exp.isPlaceholder
                  ? "border-dashed border-slate-700 bg-[#0A0F24]/60"
                  : "border-slate-800/80 bg-[#0A0F24]/95"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/25 flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {exp.internshipName}
                    </h3>
                    <p className="text-sm font-medium text-blue-300 mt-0.5">
                      {exp.organization} • {exp.role}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-slate-400 mt-2">
                      <Calendar className="w-3.5 h-3.5 text-violet-400" />
                      {exp.duration}
                    </p>
                  </div>
                </div>

                <span
                  className={`self-start px-3 py-1 rounded-full text-xs font-mono border ${
                    typeBadgeStyles[exp.type]
                  }`}
                >
                  {exp.type}
                </span>
              </div>

              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {exp.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {exp.certificateUrl ? (
                  <a
                    href={exp.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
                  >
                    <FileBadge2 className="w-4 h-4" />
                    View Certificate
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Info className="w-3.5 h-3.5 text-amber-400" />
                    Editable in src/data/experience.ts
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
