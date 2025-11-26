import { SectionCard } from "@/components/SectionCard";

export default function ScienceTechDeptPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Science & Technology Department
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          AI, robotics, space, biotech, energy, engineering, materials, computing,
          and the infrastructure of tomorrow.
        </p>
      </section>

      <SectionCard title="Purpose" subtitle="The frontier of human capability">
        <p className="text-slate-200">
          We archive scientific breakthroughs, labs, discoveries, and tools—
          and help accelerate emerging technologies through research partners.
        </p>
      </SectionCard>
    </div>
  );
}
