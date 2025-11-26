import { SectionCard } from "@/components/SectionCard";

export default function FashionDeptPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Fashion Department
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Apparel, footwear, materials, digital skins, personal identity,
          cultural symbolism — the clothing of the past and the future.
        </p>
      </section>

      <SectionCard title="Purpose" subtitle="Style as a human language">
        <p className="text-slate-200">
          We archive designs, textiles, movements, and fashion houses — while
          nurturing next-generation designers and adaptive clothing systems.
        </p>
      </SectionCard>
    </div>
  );
}
