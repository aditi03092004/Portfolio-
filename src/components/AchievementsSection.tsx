import { useState } from "react";
import { Award, Camera, FileBadge2, MapPin, Calendar, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import { achievementsData, AchievementLevel } from "../data/achievements";

const filterOptions: ("All" | AchievementLevel)[] = [
  "All",
  "National",
  "Inter-College",
  "Recognition",
];

export default function AchievementsSection() {
  const [activeFilter, setActiveFilter] = useState<"All" | AchievementLevel>("All");

  const filtered =
    activeFilter === "All"
      ? achievementsData
      : achievementsData.filter((item) => item.competitionLevel === activeFilter);

  return (
    <section id="achievements" className="py-20 sm:py-24 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="Achievements"
            title="Hackathons & Recognitions"
            description="National-level and inter-college competition wins. Event names, dates, and certificate media remain editable until verified from official certificates."
          />

          {/* Level Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter achievements by competition level"
            className="flex flex-wrap gap-2 self-start md:self-auto mb-4 md:mb-12"
          >
            {filterOptions.map((level) => (
              <button
                key={level}
                role="tab"
                aria-selected={activeFilter === level}
                type="button"
                onClick={() => setActiveFilter(level)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeFilter === level
                    ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/20"
                    : "bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl border border-slate-800/80 bg-[#0A0F24]/90 p-6 flex flex-col justify-between hover:border-blue-500/40 transition-all duration-300"
            >
              <div>
                {/* Top badges */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-blue-500/15 text-blue-300 border border-blue-500/25">
                    <Award className="w-3.5 h-3.5" />
                    {item.competitionLevel}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/25">
                    {item.positionAchieved}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {item.eventName}
                </h3>

                {/* Location & Date */}
                <div className="mt-3 space-y-1.5 text-xs text-slate-400">
                  <p className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{item.eventLocation}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    <span>{item.datePlaceholder}</span>
                  </p>
                </div>

                {/* Description */}
                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                  {item.eventDescription}
                </p>

                {item.associatedProject && (
                  <Link
                    to={`/projects/${item.associatedProject}`}
                    className="mt-3 inline-flex items-center text-xs font-medium text-blue-400 hover:text-blue-300 underline underline-offset-4"
                  >
                    View Associated Project →
                  </Link>
                )}
              </div>

              {/* Media Slots: Certificate Image & Event Photo */}
              <div className="mt-6 pt-4 border-t border-slate-800/70 space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  {item.certificateImage ? (
                    <a
                      href={item.certificateImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl overflow-hidden border border-slate-700/80 aspect-[4/3] block"
                    >
                      <img
                        src={item.certificateImage}
                        alt={`${item.eventName} certificate`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </a>
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-700/80 bg-slate-900/40 p-2.5 flex flex-col items-center justify-center text-center aspect-[4/3]">
                      <FileBadge2 className="w-5 h-5 text-slate-500 mb-1" />
                      <span className="text-[11px] text-slate-400">
                        Certificate Image
                      </span>
                      <span className="text-[10px] text-slate-500">
                        (Editable Slot)
                      </span>
                    </div>
                  )}

                  {item.eventPhoto ? (
                    <a
                      href={item.eventPhoto}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl overflow-hidden border border-slate-700/80 aspect-[4/3] block"
                    >
                      <img
                        src={item.eventPhoto}
                        alt={`${item.eventName} event`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </a>
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-700/80 bg-slate-900/40 p-2.5 flex flex-col items-center justify-center text-center aspect-[4/3]">
                      <Camera className="w-5 h-5 text-slate-500 mb-1" />
                      <span className="text-[11px] text-slate-400">
                        Event Photo
                      </span>
                      <span className="text-[10px] text-slate-500">
                        (Editable Slot)
                      </span>
                    </div>
                  )}
                </div>

                {item.verificationNote && (
                  <p className="flex items-start gap-1.5 text-[11px] text-amber-300/85 bg-amber-500/10 border border-amber-500/20 rounded-lg px-2.5 py-2">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{item.verificationNote}</span>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
