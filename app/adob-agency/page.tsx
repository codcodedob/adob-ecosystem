import { SectionCard } from "@/components/SectionCard";

export default function AdobAgencyPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Adob Agency
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto text-lg">
          Representation, partnerships, creative leadership, and AI-enhanced talent
          intelligence—supporting artists, founders, innovators, and institutions.
        </p>
      </section>

      <SectionCard title="What We Do" subtitle="Representation with intelligence">
        <p className="text-slate-200">
          Adob Agency elevates talent strategically—using cultural pattern analysis,
          real-time data signals, AI scouting, and cross-industry deal pipelines.
        </p>
      </SectionCard>

      <SectionCard title="Our Difference" subtitle="Unlike any talent agency">
        <ul className="list-disc pl-6 text-slate-300 space-y-2">
          <li>AI-rich insights on cultural traction & audience movement</li>
          <li>Cross-division integration with Future Archives & Hipsession</li>
          <li>Deal structuring powered by Dobe Finance & Dobe Capital</li>
          <li>A unified cultural-economic perspective</li>
        </ul>
      </SectionCard>
    </div>
  );
}
