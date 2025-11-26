import Link from "next/link";
import { MainNav } from "./MainNav";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg tracking-tight">
          Adob Group Holdings
        </Link>
        <MainNav />
      </div>
    </header>
  );
}
