import { SectionCard } from "@/components/SectionCard";

export default function CuisineDeptPage() {
  return (
    <div className="space-y-12">
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Cuisine Department
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Food as memory, craft, science, art, and community — from street
          recipes to molecular gastronomy and global culinary innovation.
        </p>
      </section>

      <SectionCard title="Purpose" subtitle="The taste of culture">
        <p className="text-slate-200">
          We preserve recipes, rituals, techniques, kitchens, and food systems
          across generations — and fund the creation of new culinary futures.
        </p>
      </SectionCard>
    </div>
  );
}
