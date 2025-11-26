import { ReactNode } from "react";

export function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-md mb-6">
      <h2 className="text-xl font-semibold text-white mb-1">{title}</h2>
      {subtitle && (
        <p className="text-sm text-slate-400 mb-4">{subtitle}</p>
      )}
      {children}
    </section>
  );
}
