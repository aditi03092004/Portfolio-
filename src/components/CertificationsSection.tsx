import { Award, Calendar, ExternalLink } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { certificationsData } from "../data/certifications";

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="py-24 sm:py-28 border-t border-slate-800/60 bg-[#070B19]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="08"
            eyebrow="Certifications"
            title="Verified Credentials & Certifications"
            description="Technical and competition certifications managed via portfolio_content.md. Pending entries await certificate verification."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <Reveal key={cert.id} delayMs={idx * 50}>
              <article className="surface-card surface-card-hover rounded-2xl p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20">
                      <Award className="w-3.5 h-3.5" />
                      Certification
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-violet-400" />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-300">
                    Issuer: {cert.issuer}
                  </p>
                  {cert.notes && (
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      {cert.notes}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/70">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
                    >
                      Verify Credential
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-slate-500">
                      Credential Link: PENDING (portfolio_content.md)
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
