export function PillTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300">
      {label}
    </span>
  );
}
