import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  Lightbulb,
} from "lucide-react";
import Reveal from "../components/Reveal";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import SafeImage from "../components/SafeImage";
import { projectsData } from "../data/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!project) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center px-4 pt-24 pb-16">
        <div className="surface-card max-w-md w-full rounded-2xl p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-white">
            Project Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            The requested project could not be located.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        {/* Header */}
        <Reveal>
          <div className="surface-card rounded-2xl p-6 sm:p-9 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-600/10 blur-[90px]"
            />
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-blue-500/10 text-blue-300 border border-blue-500/25">
                <Layers className="w-3.5 h-3.5" />
                {project.category}
              </span>
              <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-violet-500/10 text-violet-300 border border-violet-500/25">
                {project.statusLabel}
              </span>
              {project.metricsLabel && (
                <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                  {project.metricsLabel}
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-tight">
              {project.title}
            </h1>
            <p className="mt-2 text-lg text-blue-300 font-medium">
              {project.subtitle}
            </p>
            <p className="mt-4 text-slate-300 leading-relaxed max-w-3xl">
              {project.summary}
            </p>

            {(project.liveUrl || project.repoUrl || project.achievementRecognition) && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/20 transition-all"
                  >
                    Visit Live Website
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-900/70 hover:bg-slate-800 text-slate-200 text-sm font-medium transition-all"
                  >
                    GitHub Repository
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.achievementRecognition && (
                  <span className="px-3.5 py-2 rounded-xl text-xs font-mono bg-amber-500/10 text-amber-300 border border-amber-500/25">
                    {project.achievementRecognition}
                  </span>
                )}
              </div>
            )}
          </div>
        </Reveal>

        {/* Problem & Solution */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal delayMs={40}>
            <section className="surface-card rounded-2xl p-6 h-full">
              <h2 className="font-display text-lg font-bold text-white mb-3">
                Problem Statement
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.problemStatement}
              </p>
            </section>
          </Reveal>

          <Reveal delayMs={80}>
            <section className="surface-card rounded-2xl p-6 h-full">
              <h2 className="font-display text-lg font-bold text-white mb-3">
                Proposed Solution
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.proposedSolution}
              </p>
            </section>
          </Reveal>
        </div>

        {/* Implemented vs Proposed Features */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal delayMs={60}>
            <section className="surface-card rounded-2xl p-6 h-full">
              <h2 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Implemented Features
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {project.implementedFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal delayMs={100}>
            {project.proposedFeatures && project.proposedFeatures.length > 0 ? (
              <section className="surface-card rounded-2xl p-6 h-full">
                <h2 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-violet-400" />
                  Proposed / Future Features
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {project.proposedFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : (
              <section className="surface-card rounded-2xl p-6 h-full">
                <h2 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-blue-400" />
                  Architecture &amp; Highlights
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {project.architectureHighlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </Reveal>
        </div>

        {/* Architecture, Contributions & Tech Stack */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.proposedFeatures && project.proposedFeatures.length > 0 && (
            <Reveal delayMs={40}>
              <section className="surface-card rounded-2xl p-6 h-full">
                <h2 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-blue-400" />
                  Architecture &amp; Design Notes
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {project.architectureHighlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          <Reveal delayMs={80}>
            <section className="surface-card rounded-2xl p-6 h-full">
              <h2 className="font-display text-lg font-bold text-white mb-4">
                My Contributions &amp; Responsibilities
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {project.myContributions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {project.contributionsEditableNote && (
                <p className="mt-4 text-xs font-mono text-slate-400 border-t border-slate-800/70 pt-3">
                  Note: {project.contributionsEditableNote}
                </p>
              )}
            </section>
          </Reveal>

          <Reveal delayMs={120}>
            <section className="surface-card rounded-2xl p-6 h-full">
              <h2 className="font-display text-lg font-bold text-white mb-4">
                Technologies Used
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-950/80 text-slate-200 border border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </Reveal>
        </div>

        {/* Visual System Architecture Diagram */}
        <Reveal delayMs={60}>
          <div className="mt-6">
            <ArchitectureDiagram layers={project.architectureDiagram} />
          </div>
        </Reveal>

        {/* Screenshots */}
        <Reveal delayMs={80}>
          <section className="mt-6 surface-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-white mb-4">
              Project Screenshots
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.screenshots.map((shot, idx) =>
                shot.imageUrl ? (
                  <figure
                    key={idx}
                    className="rounded-xl overflow-hidden border border-slate-800"
                  >
                    <SafeImage
                      src={shot.imageUrl}
                      alt={shot.caption}
                      className="w-full h-56 object-cover"
                    />
                    <figcaption className="p-3 text-xs text-slate-400 bg-slate-950/60">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ) : (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-8 flex flex-col items-center justify-center text-center min-h-[180px]"
                  >
                    <ImageIcon className="w-6 h-6 text-slate-500 mb-2" />
                    <p className="text-xs text-slate-300 font-medium">
                      {shot.caption}
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 mt-1">
                      Editable in src/data/projects.ts
                    </p>
                  </div>
                )
              )}
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
