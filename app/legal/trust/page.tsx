import { SectionCard } from "@/components/SectionCard";

export default function TrustPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
          Adob Sovereign Trust
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto text-lg">
          The long-term protective structure preserving the identity, assets,
          archives, and intelligence of the entire Adob ecosystem.
        </p>
      </section>

      <SectionCard title="Purpose" subtitle="Protecting the next 100 years">
        <p className="text-slate-200">
          The Trust safeguards everything the ecosystem relies on—IP, AI systems,
          cultural archives, trademarks, equity holdings, research, land, and all
          future infrastructure.
        </p>
      </SectionCard>

      <SectionCard title="Stewardship" subtitle="Beyond individual leadership">
        <p className="text-slate-400">
          This structure ensures that the mission survives beyond founders, markets,
          or economic cycles—giving the entire ecosystem multi-generational continuity.
        </p>
      </SectionCard>
    </div>
  );
}
