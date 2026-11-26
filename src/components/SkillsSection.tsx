import { Code, Database, Globe, Shield, Sparkles, Wrench } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { skillCategories } from "../data/skills";

const iconMap: Record<string, typeof Code> = {
  programming: Code,
  "web-development": Globe,
  database: Database,
  "ai-emerging": Sparkles,
  cybersecurity: Shield,
  tools: Wrench,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-slate-800/60 bg-[#070B1A]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools, Languages & Technologies"
          description="Organized across software development, databases, AI exploration, cybersecurity concepts, and developer tooling."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.id] || Code;
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-slate-800/80 bg-[#0A0F24]/90 p-6 hover:border-blue-500/35 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/25 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-medium text-slate-200 flex items-center gap-1.5"
                    >
                      <span>{skill.name}</span>
                      {skill.note && (
                        <span
                          title={skill.note}
                          className="text-[10px] font-mono text-amber-300/90 bg-amber-500/10 px-1.5 py-0.5 rounded"
                        >
                          Verify
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
