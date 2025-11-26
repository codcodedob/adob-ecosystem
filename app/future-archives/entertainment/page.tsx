import { SectionCard } from "@/components/SectionCard";

export default function EntertainmentDeptPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Entertainment Department
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Film, music, streaming, gaming, XR, storytelling, performances and
          worldbuilding — the global engine of imagination.
        </p>
      </section>

      <SectionCard title="Purpose" subtitle="Entertainment as cultural memory">
        <p className="text-slate-200">
          We archive and shape stories: from cinema to interactive media,
          capturing how society expresses emotion, identity, and possibility.
        </p>
      </SectionCard>
    </div>
  );
}
