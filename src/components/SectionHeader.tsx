interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeader({ index, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl mb-10">
      <div className="flex items-center gap-2 text-xs font-medium text-teal-800 tracking-wide mb-2">
        <span className="font-mono tabular-nums">{index}</span>
        <span aria-hidden="true">·</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 text-balance">
        {title}
      </h2>
      <p className="mt-3 text-base text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}
