import { SectionCard } from "@/components/SectionCard";
import { PageTitleBlock } from "@/components/ui/PageTitleBlock";
import { FAMDeptNav } from "@/components/future-archives/FAMDeptNav";

const domains = [
  {
    title: "Business Development",
    globalBenchmark: "McKinsey & Company",
    yourUnit: "Adob Holdings – Strategy & Development",
    whyYou:
      "We merge classic strategy with live AI market intelligence and cultural data, designed for founders, artists, and institutions.",
  },
  {
    title: "Product Development",
    globalBenchmark: "IDEO",
    yourUnit: "Dobe Labs",
    whyYou:
      "Dobe Labs fuses human-centered design with autonomous prototyping, AI research, and physical–digital product cycles.",
  },
  {
    title: "Talent & Representation",
    globalBenchmark: "Creative Artists Agency (CAA)",
    yourUnit: "Adob Agency",
    whyYou:
      "Adob Agency represents creators, innovators, and founders using AI-native scouting and cross-industry deal intelligence.",
  },
  {
    title: "Financial Services",
    globalBenchmark: "JPMorgan Chase & Co.",
    yourUnit: "Dobe Finance",
    whyYou:
      "Dobe Finance is built as the financial layer for creators and cultural institutions, not just traditional corporate clients.",
  },
  {
    title: "Investment Fund & Capital Allocation",
    globalBenchmark: "BlackRock",
    yourUnit: "Dobe Capital",
    whyYou:
      "Dobe Capital invests in cultural assets, AI systems, and future infrastructure – the categories we believe will define global value.",
  },
  {
    title: "Museum & Cultural Institution",
    globalBenchmark: "The Louvre",
    yourUnit: "Future Archives Modern",
    whyYou:
      "We treat culture as a living operating system: commissioning, archiving, and activating work in physical, digital, and AI-native spaces.",
  },
  {
    title: "News & Global Intelligence",
    globalBenchmark: "BBC News",
    yourUnit: "Hipsession",
    whyYou:
      "Hipsession is the intelligence wire of the ecosystem, mapping how culture, technology, and finance move together worldwide.",
  },
];

export default function ArtDepartmentPage() {
  return (
    <div className="space-y-6">
      <PageTitleBlock
        eyebrow="Future Archives Modern"
        tag="Art Department"
        title="Art Department – The Seven Domains"
        subtitle="Where strategy, product, talent, finance, capital, culture, and news converge."
      />
      <FAMDeptNav />
      <SectionCard title="Overview">
        <p className="text-slate-200">
          The Art Department inside Future Archives Modern holds seven core
          domains. Each mirrors a global leader – and then extends it into a
          creative, AI-native context through the Adob ecosystem.
        </p>
      </SectionCard>

      {domains.map((d) => (
        <SectionCard
          key={d.title}
          title={d.title}
          subtitle={`Global benchmark: ${d.globalBenchmark}`}
        >
          <p className="text-slate-200 mb-1">
            <span className="font-semibold">Our unit:</span> {d.yourUnit}
          </p>
          <p className="text-slate-400 text-sm">{d.whyYou}</p>
        </SectionCard>
      ))}
    </div>
  );
}
