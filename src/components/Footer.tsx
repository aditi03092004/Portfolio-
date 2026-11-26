import { ArrowUp, Github, Linkedin, MapPin } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { profileData } from "../data/profile";

const footerLinks = [
  { label: "About", id: "about" },
  { label: "Achievements", id: "achievements" },
  { label: "Projects", id: "projects" },
  { label: "Research", id: "research" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (id: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#040611]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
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

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            {profileData.contact.linkedinUrl && !profileData.contact.isLinkedinPlaceholder && (
              <a
                href={profileData.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-900/60 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
                LinkedIn
              </a>
            )}
            {profileData.contact.githubUrl && !profileData.contact.isGithubPlaceholder && (
              <a
                href={profileData.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-900/60 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
              >
                <Github className="w-4 h-4 text-blue-400" />
                GitHub
              </a>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-900/60 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 text-violet-400" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Aditi Hundre. Built with React, TypeScript &amp; Tailwind CSS.</p>
          <p className="font-mono text-[11px]">Engineered for clarity, speed &amp; maintainability.</p>
        </div>
      </div>
    </footer>
  );
}
