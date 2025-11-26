import { SectionCard } from "@/components/SectionCard";

export default function DobeLabsPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
          Dobe Labs
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          The product development and research engine of Adob Group Holdings—
          focused on intelligent devices, software, spatial experiences, and
          tools that move human comfort and performance forward.
        </p>
      </section>

      <SectionCard
        title="What We Build"
        subtitle="From concept to living systems"
      >
        <p className="text-slate-200 mb-3">
          Dobe Labs designs and prototypes systems that sit between art,
          engineering, and daily life: from autonomous environments to creative
          tools, adaptive furniture, and AI-native interfaces.
        </p>
        <ul className="list-disc pl-6 text-slate-300 space-y-2">
          <li>Concept-to-prototype pipelines for physical and digital products</li>
          <li>Human-centered research infused with live data and AI modeling</li>
          <li>XR, spatial, and ambient computing concepts</li>
          <li>Tools for creators, founders, and cultural institutions</li>
        </ul>
      </SectionCard>

      <SectionCard
        title="Integrated with the Ecosystem"
        subtitle="Labs, Museum, Finance, Capital, and News"
      >
        <p className="text-slate-200">
          Dobe Labs doesn&apos;t operate in isolation. It listens to cultural
          signals from Future Archives Modern, intelligence from Hipsession,
          and capital pathways from Dobe Finance and Dobe Capital—turning
          insights into products that are born already in context.
        </p>
      </SectionCard>
    </div>
  );
}
