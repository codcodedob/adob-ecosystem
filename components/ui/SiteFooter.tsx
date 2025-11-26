export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800/70 bg-slate-950/90 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Adob Group Holdings. All rights reserved.</p>
        <p className="text-[11px]">
          Future Archives Modern · Dobe Labs · Adob Agency · Dobe Finance · Dobe Capital · Hipsession
        </p>
      </div>
    </footer>
  );
}
