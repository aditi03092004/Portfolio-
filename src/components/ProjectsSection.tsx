import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { projectsData } from "../data/projects";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-24 sm:py-28 border-t border-slate-800/60 bg-[#070B19]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Projects"
            title="Selected Engineering & Hackathon Builds"
            description="Production web systems, cybersecurity prototypes, climate-tech dashboards, and AI assistants. Click any project to inspect its architecture and implementation."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, index) => {
            const isFeatured = index === 0;
            const num = String(index + 1).padStart(2, "0");

            return (
              <Reveal
                key={project.slug}
                delayMs={index * 60}
                className={isFeatured ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <article className="surface-card surface-card-hover group rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between">
                  <div>
                    {/* Top Metadata Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono text-slate-500">
                          {num}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900/90 text-slate-300 border border-slate-800">
                          <Layers className="w-3 h-3 text-blue-400" />
                          {project.category}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-violet-500/10 text-violet-300 border border-violet-500/20">
                        {project.liveUrl && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        )}
                        {project.statusLabel}
                      </span>
                    </div>

                    {/* Content */}
                    <div
                      className={
                        isFeatured
                          ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                          : ""
                      }
                    >
                      <div className={isFeatured ? "lg:col-span-7" : ""}>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-blue-400/90">
                          {project.subtitle}
                        </p>
                        <p className="mt-3.5 text-sm text-slate-300 leading-relaxed">
                          {project.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-950/80 text-slate-300 border border-slate-800/90"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        className={
                          isFeatured
                            ? "lg:col-span-5 rounded-xl border border-slate-800/80 bg-slate-950/50 p-4"
                            : "mt-5 pt-4 border-t border-slate-800/60"
                        }
                      >
                        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                          Key Highlights
                        </p>
                        <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                          {project.implementedFeatures
                            .slice(0, isFeatured ? 4 : 3)
                            .map((feat, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 pt-4 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-blue-300 transition-colors"
                    >
                      <span>Explore Architecture &amp; Details</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600/25 text-blue-300 border border-blue-500/30 text-xs font-medium transition-colors"
                      >
                        Live Site
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
