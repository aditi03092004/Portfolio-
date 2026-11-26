import { Code2, Cpu, Rocket } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profileData } from "../data/profile";

const pillars = [
  {
    icon: Code2,
    title: "Full-Stack & Database Systems",
    description:
      "Building structured web applications with PostgreSQL, MySQL, React.js, and role-based workflows.",
  },
  {
    icon: Cpu,
    title: "AI & Emerging Tech",
    description:
      "Exploring Generative AI, Agentic AI, AI-assisted development, and practical automation.",
  },
  {
    icon: Rocket,
    title: "Hackathon Execution",
    description:
      "Turning real-world problem statements into working prototypes under 24-hour national competition constraints.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering practical solutions with clarity and purpose"
          description="A Computer Science & Engineering student focused on software architecture, AI exploration, and high-impact hackathon builds."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
            {profileData.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="lg:col-span-5 grid gap-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-800/80 bg-[#0A0F24]/90 p-5 hover:border-violet-500/35 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/20 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-white text-base">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
