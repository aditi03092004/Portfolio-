import { Code, Database, Globe, Shield, Sparkles, Wrench } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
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
      className="py-24 sm:py-28 border-t border-slate-800/60 bg-[#070B19]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Technical Skills"
            title="Tools, Languages & Technologies"
            description="Organized across software development, databases, AI exploration, cybersecurity concepts, and developer tooling."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.id] || Code;
            return (
              <Reveal key={category.id} delayMs={idx * 50}>
                <div className="surface-card surface-card-hover rounded-2xl p-6 h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/25 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {category.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    {category.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800/90 text-xs font-medium text-slate-200 flex items-center gap-1.5"
                      >
                        <span>{skill.name}</span>
                        {skill.note && (
                          <span
                            title={skill.note}
                            className="text-[10px] font-mono text-slate-400 bg-slate-800/80 px-1.5 py-0.5 rounded"
                          >
                            Verify
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
