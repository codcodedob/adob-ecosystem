import Link from "next/link";
import { SectionCard } from "@/components/SectionCard";

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* HERO */}
      <section className="text-center pt-10 pb-6">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
          Adob Group Holdings
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          A global ecosystem integrating culture, technology, capital, and human
          potential — expressed through Future Archives Modern, Dobe Labs, Dobe
          Finance, Dobe Capital, Adob Agency, and Hipsession.
        </p>
      </section>

      {/* DIVISIONS */}
      <SectionCard title="Ecosystem Divisions">
        <div className="grid md:grid-cols-2 gap-4">
          <DivisionLink
            href="/future-archives"
            title="Future Archives Modern"
            desc="Seven cultural departments documenting and designing the future."
          />
          <DivisionLink
            href="/dobe-labs"
            title="Dobe Labs"
            desc="Product design, prototyping & advanced R&D."
          />
          <DivisionLink
            href="/adob-agency"
            title="Adob Agency"
            desc="Representation, scouting & cultural partnerships."
          />
          <DivisionLink
            href="/dobe-finance"
            title="Dobe Finance"
            desc="Financial tools and services built for creative economies."
          />
          <DivisionLink
            href="/dobe-capital"
            title="Dobe Capital"
            desc="Investment fund allocating toward future infrastructure & culture."
          />
          <DivisionLink
            href="/hipsessions"
            title="Hipsession"
            desc="Global news, intelligence & real-time cultural analysis."
          />
        </div>
      </SectionCard>
    </div>
  );
}

function DivisionLink({
  href,
  title,
  desc,
}: {
  href: string;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-slate-800 bg-slate-900/50 p-4 hover:border-slate-500 transition"
    >
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-slate-400">{desc}</p>
    </Link>
  );
}
