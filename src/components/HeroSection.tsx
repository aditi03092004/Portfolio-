import { useState } from "react";
import { ArrowRight, Award, Download, Mail, Sparkles, X } from "lucide-react";
import { profileData } from "../data/profile";

export default function HeroSection() {
  const [showResumeNotice, setShowResumeNotice] = useState(false);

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
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-grid-subtle"
    >
      {/* Ambient Radial Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-blue-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 w-[460px] h-[460px] rounded-full bg-violet-600/15 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 backdrop-blur-sm text-xs sm:text-sm text-slate-300 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>B.E. Computer Science &amp; Engineering • Class of 2027</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
            Hello, I&apos;m{" "}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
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
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
            >
              Explore My Work
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("achievements")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700/80 bg-slate-900/70 hover:bg-slate-800/80 hover:border-slate-600 text-slate-100 font-medium text-sm sm:text-base transition-all cursor-pointer"
            >
              <Award className="w-4 h-4 text-violet-400" />
              View Achievements
            </button>

            <button
              type="button"
              onClick={handleResumeClick}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700/80 bg-slate-900/70 hover:bg-slate-800/80 hover:border-slate-600 text-slate-100 font-medium text-sm sm:text-base transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-blue-400" />
              Download Resume
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-800 bg-transparent hover:bg-slate-900/80 text-slate-300 hover:text-white font-medium text-sm sm:text-base transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4 text-slate-400" />
              Contact Me
            </button>
          </div>

          {/* Quick Verified Highlights Strip */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {profileData.aboutHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-800/80 bg-[#0A0F24]/80 backdrop-blur-sm p-4 hover:border-blue-500/30 transition-colors"
              >
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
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
      </div>

      {/* Resume Placeholder Notice Modal */}
      {showResumeNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        >
          <div className="max-w-md w-full rounded-2xl border border-slate-700 bg-[#0B1126] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h3
                id="resume-modal-title"
                className="font-display text-lg font-semibold text-white"
              >
                Resume PDF Placeholder
              </h3>
              <button
                type="button"
                onClick={() => setShowResumeNotice(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Your resume PDF has not been attached yet. To enable one-click
              download, place your PDF file in{" "}
              <code className="text-blue-300 bg-slate-900 px-1.5 py-0.5 rounded">
                public/Aditi_Hundre_Resume.pdf
              </code>{" "}
              and update <code className="text-blue-300">resumeUrl</code> in{" "}
              <code className="text-blue-300">src/data/profile.ts</code>.
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowResumeNotice(false)}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
