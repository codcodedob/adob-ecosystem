import { SectionCard } from "@/components/SectionCard";

export default function HoldingsPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
          Adob Group Holdings
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          The strategic and cultural parent company overseeing Future Archives Modern,
          Dobe Labs, Adob Agency, Dobe Finance, Dobe Capital, and Hipsession.
        </p>
      </section>

      <SectionCard title="Our Role" subtitle="The ecosystem core">
        <p className="text-slate-200">
          Adob Group Holdings functions as the central command structure—shaping
          long-term vision, unifying research, allocating capital, preserving culture,
          and maintaining multi-decade continuity across all divisions.
        </p>
        <p className="text-slate-400 text-sm mt-3">
          Everything flows upward into the Holdings layer for stability, identity,
          and cultural direction.
        </p>
      </SectionCard>

      <SectionCard title="Governance">
        <p className="text-slate-200">
          The organization is secured under the Adob Sovereign Trust—ensuring safe,
          ethical, long-term stewardship of assets, intellectual property, creative
          archives, AI systems, and future infrastructure.
        </p>
      </SectionCard>
    </div>
  );
}
