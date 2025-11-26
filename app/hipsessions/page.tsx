import { SectionCard } from "@/components/SectionCard";
import { PageTitleBlock } from "@/components/ui/PageTitleBlock";

const sampleStories = [
  {
    category: "Culture",
    title: "Global street scenes are becoming the new galleries.",
    summary:
      "Pop-ups, block parties, and creator-led events are redefining how art is discovered and experienced.",
  },
  {
    category: "Technology",
    title: "AI-native studios are shifting from tools to collaborators.",
    summary:
      "Studios are beginning to treat AI as part of the creative team—designing entire pipelines around human–AI co-creation.",
  },
  {
    category: "Finance",
    title: "Creative IP is being treated like infrastructure.",
    summary:
      "Funds and institutions are experimenting with models that treat music, film, and games like long-term infrastructure plays.",
  },
];

export default function HipsessionsPage() {
  return (
    <div className="space-y-10">
      <PageTitleBlock
        eyebrow="News & Intelligence"
        tag="Hipsession"
        title="Hipsession"
        subtitle="A global news and intelligence desk combining real journalism with real-time AI analysis."
      />

      <SectionCard title="Top Stories Today">
        <div className="grid md:grid-cols-3 gap-4">
          {sampleStories.map((story) => (
            <article
              key={story.title}
              className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 flex flex-col gap-2"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                {story.category}
              </p>
              <h3 className="text-sm font-semibold text-white">
                {story.title}
              </h3>
              <p className="text-xs text-slate-400">{story.summary}</p>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Why Hipsession Is Different"
        subtitle="A new kind of newsroom"
      >
        <p className="text-slate-200 mb-2">
          Most news is reactive. Hipsession is predictive — using live inputs
          from Dobe Labs, Future Archives Modern, and global cultural signals.
        </p>
        <ul className="list-disc pl-6 text-slate-300 space-y-2 text-sm">
          <li>AI-enhanced context summaries on every topic</li>
          <li>Cross-analysis across culture, technology, and finance</li>
          <li>Linked directly to the Adob ecosystem for total visibility</li>
        </ul>
      </SectionCard>
    </div>
  );
}
