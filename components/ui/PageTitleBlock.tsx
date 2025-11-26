import { PillTag } from "./PillTag";

export function PageTitleBlock({
  eyebrow,
  tag,
  title,
  subtitle,
}: {
  eyebrow?: string;
  tag?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="pt-10 pb-6 text-center space-y-3">
      {(eyebrow || tag) && (
        <div className="flex items-center justify-center gap-3">
          {eyebrow && (
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-500">
              {eyebrow}
            </p>
          )}
          {tag && <PillTag label={tag} />}
        </div>
      )}
      <h1 className="text-4xl font-bold tracking-tight text-white">
        {title}
      </h1>
      {subtitle && (
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          {subtitle}
        </p>
      )}
    </section>
  );
}
