interface SectionHeaderProps {
  eyebrow: string;
  index?: string;
  title: string;
  description?: string;
}

export default function SectionHeader({
  eyebrow,
  index,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="max-w-3xl mb-12 sm:mb-14">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-[11px] font-mono uppercase tracking-widest mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
        {index && <span className="text-slate-400">{index} /</span>}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-white tracking-tight leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-slate-400 text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
