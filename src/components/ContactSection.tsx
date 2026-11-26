import { useState, FormEvent } from "react";
import { Github, Linkedin, Mail, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { profileData } from "../data/profile";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill out your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("submitted");
    setErrorMsg("");

    if (!profileData.contact.isEmailPlaceholder && profileData.contact.email) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${profileData.contact.email}?subject=${subject}&body=${body}`;
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 border-t border-slate-800/60 bg-[#070B19]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="09"
            eyebrow="Contact"
            title="Let's Connect"
            description="Open to software engineering internships, hackathon collaborations, research discussions, and developer roles."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/25 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  {profileData.contact.isEmailPlaceholder ? (
                    <p className="text-sm font-mono text-slate-300 mt-1">
                      {profileData.contact.email}
                    </p>
                  ) : (
                    <a
                      href={`mailto:${profileData.contact.email}`}
                      className="text-sm text-white hover:text-blue-300 mt-1 block"
                    >
                      {profileData.contact.email}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/25 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="text-sm text-slate-200 mt-1">
                    {profileData.contact.location}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-800/70 flex flex-wrap gap-3">
                {profileData.contact.isGithubPlaceholder ||
                !profileData.contact.githubUrl ? (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950/60 text-xs font-mono text-slate-400">
                    <Github className="w-4 h-4 text-slate-500" />
                    GitHub: PENDING
                  </span>
                ) : (
                  <a
                    href={profileData.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700/80 bg-slate-900/70 hover:bg-slate-800 text-sm text-slate-200 transition-colors"
                  >
                    <Github className="w-4 h-4 text-blue-400" />
                    GitHub Profile
                  </a>
                )}

                {profileData.contact.isLinkedinPlaceholder ||
                !profileData.contact.linkedinUrl ? (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950/60 text-xs font-mono text-slate-400">
                    <Linkedin className="w-4 h-4 text-slate-500" />
                    LinkedIn: PENDING
                  </span>
                ) : (
                  <a
                    href={profileData.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700/80 bg-slate-900/70 hover:bg-slate-800 text-sm text-slate-200 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Collaborator Name"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about an internship, role, or collaboration..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-y"
                />
              </div>

              {status === "error" && (
                <p className="flex items-center gap-2 text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {errorMsg}
                </p>
              )}

              {status === "submitted" && (
                <p className="flex items-center gap-2 text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {profileData.contact.isEmailPlaceholder
                    ? "Message validated! Add your email address in src/data/profile.ts to enable direct mailto delivery."
                    : "Opening your email client to send your message."}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
