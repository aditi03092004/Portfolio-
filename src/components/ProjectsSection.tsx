import { ArrowUpRight, ExternalLink, FolderGit2, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import { projectsData } from "../data/projects";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-t border-slate-800/60 bg-[#070B1A]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Featured Engineering & Hackathon Builds"
          description="Each project includes a dedicated detail page with problem statements, implemented vs. proposed features, architecture notes, and technology stack."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, index) => (
            <article
              key={project.slug}
              className={`group rounded-2xl border border-slate-800/80 bg-[#0A0F24]/95 p-6 flex flex-col justify-between hover:border-blue-500/45 hover:-translate-y-0.5 transition-all duration-300 ${
                index === 0 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-slate-800/90 text-slate-300 border border-slate-700/70">
                    <Layers className="w-3.5 h-3.5 text-blue-400" />
                    {project.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-violet-500/15 text-violet-300 border border-violet-500/25">
                    {project.statusLabel}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-400/90">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {project.summary}
                </p>

                {/* Key Features Preview */}
                <ul className="mt-4 space-y-1.5 text-xs text-slate-400">
                  {project.implementedFeatures.slice(0, 3).map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900/90 text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-blue-300 transition-colors"
                >
                  <FolderGit2 className="w-4 h-4 text-violet-400" />
                  View Project Details
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600/25 text-blue-300 border border-blue-500/30 text-xs font-medium transition-colors"
                  >
                    Live Website
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
