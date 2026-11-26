import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  Download,
  ExternalLink,
  Mail,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { profileData } from "../data/profile";

export default function HeroSection() {
  const [showResumeNotice, setShowResumeNotice] = useState(false);

  useEffect(() => {
    if (!showResumeNotice) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowResumeNotice(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showResumeNotice]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleResumeClick = () => {
    if (profileData.contact.isResumePlaceholder || !profileData.contact.resumeUrl) {
      setShowResumeNotice(true);
      return;
    }
    window.open(profileData.contact.resumeUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="home"
      className="relative min-h-[94vh] flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Faded architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle mask-radial-fade"
      />

      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-[540px] h-[540px] rounded-full bg-blue-600/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 w-[480px] h-[480px] rounded-full bg-violet-600/15 blur-[140px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Primary Copy & Actions */}
          <div className="lg:col-span-7 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-700/80 bg-[#0A0F24]/80 backdrop-blur-md text-xs font-mono text-slate-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>B.E. Computer Science &amp; Engineering • Class of 2027</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-white leading-[1.08]">
              Hello, I&apos;m{" "}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
                {profileData.name}
              </span>
              .
            </h1>

            <p className="mt-5 font-display text-lg sm:text-2xl font-medium text-slate-200 leading-snug">
              {profileData.subHeadline}
            </p>

            <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
              {profileData.heroBio}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("achievements")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700/80 bg-[#0A0F24]/80 hover:bg-slate-800/80 hover:border-slate-600 text-slate-100 font-medium text-sm transition-all cursor-pointer"
              >
                <Award className="w-4 h-4 text-violet-400" />
                View Achievements
              </button>

              <button
                type="button"
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700/80 bg-[#0A0F24]/80 hover:bg-slate-800/80 hover:border-slate-600 text-slate-100 font-medium text-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-blue-400" />
                Download Resume
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-transparent hover:border-slate-800 hover:bg-slate-900/60 text-slate-300 hover:text-white font-medium text-sm transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                Contact Me
              </button>
            </div>
          </div>

          {/* Right Column: Engineering Profile Snapshot Card */}
          <div className="lg:col-span-5 animate-fade-up">
            <div className="surface-card rounded-2xl overflow-hidden">
              {/* Window Title Bar */}
              <div className="px-4 py-3 border-b border-slate-800/80 bg-slate-950/60 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                </div>
                <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-blue-400" />
                  engineer.profile.ts
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  2027
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-5">
                <div className="space-y-2 font-mono text-xs sm:text-[13px] leading-relaxed">
                  <p className="text-slate-400">
                    <span className="text-violet-400">const</span>{" "}
                    <span className="text-blue-300">developer</span> = {"{"}
                  </p>
                  <p className="pl-4 text-slate-300">
                    institution:{" "}
                    <span className="text-emerald-300">
                      &quot;Jain College of Engineering &amp; Research&quot;
                    </span>
                    ,
                  </p>
                  <p className="pl-4 text-slate-300">
                    focus:{" "}
                    <span className="text-emerald-300">
                      [&quot;Full-Stack&quot;, &quot;PostgreSQL&quot;, &quot;AI&quot;]
                    </span>
                    ,
                  </p>
                  <p className="pl-4 text-slate-300">
                    productionImpact:{" "}
                    <span className="text-amber-300">&quot;400+ ERP users&quot;</span>,
                  </p>
                  <p className="pl-4 text-slate-300">
                    publication:{" "}
                    <span className="text-emerald-300">&quot;IJERT Author&quot;</span>,
                  </p>
                  <p className="text-slate-400">{"};"}</p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Sparkles className="w-4 h-4 text-violet-400 shrink-0" />
                    <span>Smart Admission ERP (Live)</span>
                  </div>
                  <a
                    href="https://jcererp-system.pages.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    jcererp-system.pages.dev
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profileData.aboutHighlights.map((item) => (
            <div
              key={item.label}
              className="surface-card surface-card-hover rounded-2xl p-5"
            >
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                {item.label}
              </p>
              <p className="mt-1.5 font-display font-semibold text-white text-base">
                {item.value}
              </p>
              {item.note && (
                <p className="mt-1 text-xs text-slate-400">{item.note}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Resume Placeholder Notice Modal */}
      {showResumeNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <div className="surface-card max-w-md w-full rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h3
                id="resume-modal-title"
                className="font-display text-lg font-semibold text-white"
              >
                Resume PDF Not Yet Attached
              </h3>
              <button
                type="button"
                onClick={() => setShowResumeNotice(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Place your PDF file in{" "}
              <code className="text-blue-300 bg-slate-900 px-1.5 py-0.5 rounded">
                public/Aditi_Hundre_Resume.pdf
              </code>{" "}
              and set <code className="text-blue-300">resumeUrl</code> in{" "}
              <code className="text-blue-300">src/data/profile.ts</code> to enable
              direct downloads.
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowResumeNotice(false)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
