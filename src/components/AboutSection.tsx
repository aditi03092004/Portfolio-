import { Code2, Cpu, Rocket } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { profileData } from "../data/profile";

const pillars = [
  {
    icon: Code2,
    title: "Full-Stack & Database Systems",
    description:
      "Designing structured web applications with PostgreSQL, MySQL, React.js, and role-based institutional workflows.",
  },
  {
    icon: Cpu,
    title: "AI & Emerging Technologies",
    description:
      "Exploring Generative AI, Agentic AI, AI-assisted development, and practical automation systems.",
  },
  {
    icon: Rocket,
    title: "Hackathon Execution",
    description:
      "Shipping working prototypes under 24-hour national competition constraints across FinTech, ClimateTech, and AgriTech.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-28 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="Engineering practical solutions with clarity and purpose"
            description="A Computer Science & Engineering student focused on software architecture, AI exploration, and high-impact hackathon builds."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-7 space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
            {profileData.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </Reveal>

          <div className="lg:col-span-5 grid gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delayMs={idx * 70}>
                  <div className="surface-card surface-card-hover rounded-2xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/25 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-white text-base">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
