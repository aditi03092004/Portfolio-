import { Calendar, GraduationCap, MapPin, CheckCircle2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { profileData } from "../data/profile";

export default function EducationSection() {
  const { education } = profileData;

  return (
    <section
      id="education"
      className="py-24 sm:py-28 border-t border-slate-800/60 bg-[#070B19]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Education"
            title="Academic Foundation"
            description="Undergraduate engineering studies in Computer Science & Engineering."
          />
        </Reveal>

        <Reveal>
          <div className="surface-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-blue-600/10 to-transparent pointer-events-none"
            />

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600/25 to-violet-600/25 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {education.degree} in {education.branch}
                  </h3>
                  <p className="mt-1 text-base font-medium text-blue-300">
                    {education.institution}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-violet-400" />
                      {education.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                      <Calendar className="w-4 h-4 text-blue-400" />
                      Class of {education.graduationYear}
                    </span>
                  </div>
                </div>
              </div>

              <span className="self-start px-3.5 py-1.5 rounded-full text-xs font-mono bg-blue-500/15 text-blue-300 border border-blue-500/30">
                {education.status}
              </span>
            </div>

            <ul className="mt-7 pt-6 border-t border-slate-800/70 grid grid-cols-1 md:grid-cols-3 gap-5">
              {education.highlights.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
