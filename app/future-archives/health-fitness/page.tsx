import { SectionCard } from "@/components/SectionCard";

export default function HealthFitnessDeptPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Health & Fitness Department
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Human performance, healing, mobility, longevity, physical culture, and
          the technologies that advance the human body.
        </p>
      </section>

      <SectionCard title="Purpose" subtitle="Movement as life">
        <p className="text-slate-200">
          We document training systems, sports, recovery methods, bio-tracking,
          and wellness rituals — while exploring futuristic movement practices.
        </p>
      </SectionCard>
    </div>
  );
}
