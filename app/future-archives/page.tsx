import Link from "next/link";
import { SectionCard } from "@/components/SectionCard";

const departments = [
  { href: "/future-archives/art", label: "Art" },
  { href: "/future-archives/entertainment", label: "Entertainment" },
  { href: "/future-archives/cuisine", label: "Cuisine" },
  { href: "/future-archives/fashion", label: "Fashion" },
  { href: "/future-archives/health-fitness", label: "Health & Fitness" },
  { href: "/future-archives/science-tech", label: "Science & Tech" },
  { href: "/future-archives/community", label: "Community" },
];

export default function FutureArchivesPage() {
  return (
    <div className="space-y-12">
      {/* HERO */}
      <section className="pt-10 pb-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
          Future Archives Modern
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          A next-generation cultural institution documenting the evolution of
          art, entertainment, cuisine, fashion, health, science, and community.
          Each department is an active archive — living, updating, and shaping
          the future.
        </p>
      </section>

      {/* DEPARTMENTS */}
      <SectionCard title="Departments">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {departments.map((d) => (
            <Link
              key={d.href}
              href={d.href}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-center hover:border-slate-500 transition"
            >
              <span className="text-white font-medium">{d.label}</span>
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
