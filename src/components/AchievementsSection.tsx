import { useEffect, useState } from "react";
import {
  Award,
  Camera,
  FileBadge2,
  MapPin,
  Calendar,
  ArrowUpRight,
  Trophy,
  Medal,
  X,
  Maximize2,
} from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import AnimatedCounter from "./AnimatedCounter";
import SafeImage from "./SafeImage";
import {
  achievementsData,
  AchievementItem,
  AchievementLevel,
} from "../data/achievements";

const filterOptions: ("All" | AchievementLevel)[] = [
  "All",
  "National",
  "Inter-College",
  "Recognition",
];

const stats = [
  {
    value: 3,
    suffix: "",
    label: "National Podium Finishes",
    detail: "1st, 2nd & 3rd Place",
  },
  {
    value: 4,
    suffix: "",
    label: "Inter-College Wins",
    detail: "Jain College of Engineering",
  },
  {
    value: 24,
    suffix: "h",
    label: "National Sprint Format",
    detail: "Ideathons & Hackathons",
  },
  {
    value: 2,
    suffix: "",
    label: "Domain Recognitions",
    detail: "AI & Cybersecurity",
  },
];

function getPodiumStyle(position: string) {
  if (position.includes("1st")) {
    return {
      border: "border-amber-400/35 hover:border-amber-400/60",
      badge: "bg-amber-500/15 text-amber-300 border-amber-400/35",
      glow: "from-amber-500/12 via-transparent to-transparent",
    };
  }
  if (position.includes("2nd")) {
    return {
      border: "border-blue-400/35 hover:border-blue-400/60",
      badge: "bg-blue-500/15 text-blue-300 border-blue-400/35",
      glow: "from-blue-500/12 via-transparent to-transparent",
    };
  }
  return {
    border: "border-violet-400/35 hover:border-violet-400/60",
    badge: "bg-violet-500/15 text-violet-300 border-violet-400/35",
    glow: "from-violet-500/12 via-transparent to-transparent",
  };
}

export default function AchievementsSection() {
  const [activeFilter, setActiveFilter] = useState<"All" | AchievementLevel>("All");
  const [lightboxMedia, setLightboxMedia] = useState<{
    src: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!lightboxMedia) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxMedia(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxMedia]);

  const nationalItems = achievementsData.filter(
    (item) => item.competitionLevel === "National"
  );
  const otherItems = achievementsData.filter(
    (item) => item.competitionLevel !== "National"
  );

  const filteredOther =
    activeFilter === "All"
      ? otherItems
      : otherItems.filter((item) => item.competitionLevel === activeFilter);

  const showNational = activeFilter === "All" || activeFilter === "National";
  const showOther = activeFilter !== "National" && filteredOther.length > 0;

  const renderMediaSlots = (item: AchievementItem) => (
    <div className="mt-6 pt-4 border-t border-slate-800/70 space-y-2.5">
      <div className="grid grid-cols-2 gap-2.5">
        {item.certificateImage ? (
          <button
            type="button"
            onClick={() =>
              setLightboxMedia({
                src: item.certificateImage!,
                title: `${item.eventName} — Certificate`,
              })
            }
            className="group/media relative rounded-xl overflow-hidden border border-slate-700/80 aspect-[4/3] block cursor-pointer"
          >
            <SafeImage
              src={item.certificateImage}
              alt={`${item.eventName} certificate`}
              className="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-300"
            />
            <span className="absolute inset-0 bg-black/40 opacity-0 group-hover/media:opacity-100 transition-opacity flex items-center justify-center">
              <Maximize2 className="w-4 h-4 text-white" />
            </span>
          </button>
        ) : (
          <div className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-2.5 flex flex-col items-center justify-center text-center aspect-[4/3]">
            <FileBadge2 className="w-4 h-4 text-slate-500 mb-1" />
            <span className="text-[11px] font-mono text-slate-400">
              Certificate Photo
            </span>
            <span className="text-[10px] text-slate-500">Add actual scan</span>
          </div>
        )}

        {item.eventPhoto ? (
          <button
            type="button"
            onClick={() =>
              setLightboxMedia({
                src: item.eventPhoto!,
                title: `${item.eventName} — Trophy / Event Photo`,
              })
            }
            className="group/media relative rounded-xl overflow-hidden border border-slate-700/80 aspect-[4/3] block cursor-pointer"
          >
            <SafeImage
              src={item.eventPhoto}
              alt={`${item.eventName} trophy and event`}
              className="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-300"
            />
            <span className="absolute inset-0 bg-black/40 opacity-0 group-hover/media:opacity-100 transition-opacity flex items-center justify-center">
              <Maximize2 className="w-4 h-4 text-white" />
            </span>
          </button>
        ) : (
          <div className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-2.5 flex flex-col items-center justify-center text-center aspect-[4/3]">
            <Camera className="w-4 h-4 text-slate-500 mb-1" />
            <span className="text-[11px] font-mono text-slate-400">
              Trophy / Event Photo
            </span>
            <span className="text-[10px] text-slate-500">Add actual photo</span>
          </div>
        )}
      </div>

      {item.verificationNote && (
        <p className="text-[11px] font-mono text-slate-500 leading-relaxed">
          Note: {item.verificationNote}
        </p>
      )}
    </div>
  );

  return (
    <section id="achievements" className="py-24 sm:py-28 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            index="03"
            eyebrow="Achievements"
            title="Hackathons & Recognitions"
            description="National-level podium finishes and inter-college competition wins. Actual trophy and certificate photographs can be attached in src/data/achievements.ts without duplicating awards."
          />

          <div
            role="tablist"
            aria-label="Filter achievements by competition level"
            className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl border border-slate-800/80 bg-[#0A0F24]/80 self-start md:self-auto mb-4 md:mb-14"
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
                    ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Achievement Statistics */}
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between"
              >
                <p className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <div className="mt-2">
                  <p className="text-sm font-semibold text-white">{stat.label}</p>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* National-Level Spotlight */}
        {showNational && (
          <div className="mb-12">
            <div className="flex items-center gap-2.5 mb-5">
              <Trophy className="w-4 h-4 text-amber-400" />
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate-300">
                National-Level Podium Finishes
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {nationalItems.map((item, idx) => {
                const podium = getPodiumStyle(item.positionAchieved);
                return (
                  <Reveal key={item.id} delayMs={idx * 60}>
                    <article
                      className={`surface-card surface-card-hover relative overflow-hidden rounded-2xl p-6 h-full flex flex-col justify-between border ${podium.border}`}
                    >
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${podium.glow}`}
                      />
                      <div className="relative">
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900/90 text-slate-200 border border-slate-700/80">
                            <Trophy className="w-3.5 h-3.5 text-amber-400" />
                            National Level
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border ${podium.badge}`}
                          >
                            <Medal className="w-3.5 h-3.5" />
                            {item.positionAchieved}
                          </span>
                        </div>

                        <h4 className="font-display text-lg font-bold text-white leading-snug">
                          {item.eventName}
                        </h4>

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

                        <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                          {item.eventDescription}
                        </p>
                      </div>

                      <div className="relative">{renderMediaSlots(item)}</div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

        {/* Inter-College & Domain Recognitions */}
        {showOther && (
          <div>
            {activeFilter === "All" && (
              <div className="flex items-center gap-2.5 mb-5">
                <Award className="w-4 h-4 text-blue-400" />
                <h3 className="font-mono text-xs uppercase tracking-widest text-slate-300">
                  Inter-College Wins &amp; Verified Recognitions
                </h3>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOther.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 50}>
                  <article className="surface-card surface-card-hover rounded-2xl p-6 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20">
                          <Award className="w-3.5 h-3.5" />
                          {item.competitionLevel}
                        </span>
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/25">
                          {item.positionAchieved}
                        </span>
                      </div>

                      <h4 className="font-display text-lg font-bold text-white leading-snug">
                        {item.eventName}
                      </h4>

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

                      <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                        {item.eventDescription}
                      </p>

                      {item.associatedProject && (
                        <Link
                          to={`/projects/${item.associatedProject}`}
                          className="mt-3.5 inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <span>Associated Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>

                    {renderMediaSlots(item)}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal for Trophy & Certificate Photographs */}
      {lightboxMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxMedia.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setLightboxMedia(null)}
        >
          <div
            className="surface-card max-w-3xl w-full rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between gap-4">
              <p className="text-sm font-display font-semibold text-white truncate">
                {lightboxMedia.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxMedia(null)}
                aria-label="Close image preview"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-950 p-3 flex items-center justify-center">
              <img
                src={lightboxMedia.src}
                alt={lightboxMedia.title}
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
