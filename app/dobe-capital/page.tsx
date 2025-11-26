import { SectionCard } from "@/components/SectionCard";

export default function DobeCapitalPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
          Dobe Capital
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          An investment fund focused on cultural infrastructure, AI systems,
          human-centered technology, and the experiences that define how people
          live, create, move, and connect.
        </p>
      </section>

      <SectionCard
        title="Investment Thesis"
        subtitle="Where we believe the next century is going"
      >
        <p className="text-slate-200 mb-3">
          Dobe Capital allocates into projects, companies, and systems that
          expand human potential: from tools for creators and adaptive
          environments to AI platforms, robotics, and experiential spaces.
        </p>
        <ul className="list-disc pl-6 text-slate-300 space-y-2">
          <li>Cultural venues and digital–physical hybrid experiences</li>
          <li>AI and infrastructure powering creative industries</li>
          <li>Studios, labs, and platforms emerging from the Adob ecosystem</li>
          <li>Long-term bets on human comfort, autonomy, and expression</li>
        </ul>
      </SectionCard>

      <SectionCard
        title="Ecosystem Advantage"
        subtitle="Capital informed by live culture & research"
      >
        <p className="text-slate-200">
          Because Dobe Capital sits inside Adob Group Holdings, it isn&apos;t
          guessing from the outside. It sees live intelligence from Hipsession,
          prototypes from Dobe Labs, cultural signals from Future Archives
          Modern, and relationships from Adob Agency—allowing it to invest
          with unusual clarity.
        </p>
      </SectionCard>
    </div>
  );
}
