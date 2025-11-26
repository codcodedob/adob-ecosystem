import { SectionCard } from "@/components/SectionCard";

export default function CommunityDeptPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Community Department
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          People, neighborhoods, culture hubs, collaboration, education,
          gatherings, rituals, and the social systems that define our world.
        </p>
      </section>

      <SectionCard title="Purpose" subtitle="People are the archive">
        <p className="text-slate-200">
          We preserve stories, local scenes, shared spaces, cultural groups,
          migrations, festivals, and community-driven innovation — the heart
          of human evolution.
        </p>
      </SectionCard>
    </div>
  );
}
