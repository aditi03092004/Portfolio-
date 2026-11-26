import { ArrowUp, Github, MapPin } from "lucide-react";
import { profileData } from "../data/profile";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#040611]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-white">
              {profileData.name}
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Computer Science &amp; Engineering (B.E. 2027) •{" "}
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                {profileData.contact.location}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={profileData.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-800 bg-slate-900/60 text-sm text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
            >
              <Github className="w-4 h-4 text-blue-400" />
              GitHub
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-800 bg-slate-900/60 text-sm text-slate-300 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 text-violet-400" />
              Back to Top
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Aditi Hundre. Built with React, TypeScript &amp; Tailwind CSS.</p>
          <p>Designed for recruiters, engineering teams &amp; hackathon organizers.</p>
        </div>
      </div>
    </footer>
  );
}
