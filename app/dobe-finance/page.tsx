import { SectionCard } from "@/components/SectionCard";

export default function DobeFinancePage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
          Dobe Finance
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          The financial layer for creators, founders, and cultural institutions—
          designed around intellectual property, revenue flows, and future
          potential rather than just legacy credit models.
        </p>
      </section>

      <SectionCard
        title="How We Operate"
        subtitle="Finance built for creative economies"
      >
        <p className="text-slate-200 mb-3">
          Dobe Finance structures tools and services to match the reality of
          modern work: multi-income lives, IP-based earnings, subscriptions,
          royalties, tours, digital products, and more.
        </p>
        <ul className="list-disc pl-6 text-slate-300 space-y-2">
          <li>Cashflow support and revenue-based structures</li>
          <li>Financial planning for creators, studios, and labs</li>
          <li>Bridges between traditional banking and new digital rails</li>
          <li>Support for projects emerging from Dobe Labs & Future Archives</li>
        </ul>
      </SectionCard>

      <SectionCard
        title="Connected to the Adob Network"
        subtitle="Finance that sees the whole ecosystem"
      >
        <p className="text-slate-200">
          Because Dobe Finance is woven into Adob Holdings, it can see the
          bigger picture: talent from Adob Agency, research from Dobe Labs,
          cultural traction from Future Archives, and macro signals from
          Hipsession—all feeding into better financial decisions.
        </p>
      </SectionCard>
    </div>
  );
}
