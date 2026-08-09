import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/Shell";
import { TOPICS } from "@/data/topics";

const TITLE = "AI Nexus — Interactive AI & ML Interview Learning Platform";
const DESC =
  "Learn transformers, RAG, agents, CNNs and the full AI interview syllabus through animated pipelines, simulators, mathematics and curated resources.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Index,
});

const STATS = [
  { value: `${TOPICS.length}`, label: "Deep-dive modules" },
  { value: "22", label: "Sections per topic" },
  { value: "8", label: "Interactive simulators" },
  { value: "100%", label: "Interview-focused" },
];

function Index() {
  const featured = TOPICS.filter((t) =>
    ["transformers", "rag", "ai-agents", "cnn", "gpt-llms", "fine-tuning"].includes(t.slug),
  );

  return (
    <Shell>
      <section className="relative overflow-hidden">
        <div className="grid-noise pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-neon-gradient animate-pulse-glow opacity-30" />
        <div className="relative mx-auto max-w-5xl px-6 pt-28 pb-20 text-center">
          <span className="glass inline-flex rounded-full px-4 py-1.5 text-xs tracking-wide text-muted-foreground">
            Built for Google · OpenAI · Anthropic · NVIDIA interviews
          </span>
          <h1 className="mt-8 text-5xl font-semibold leading-[1.05] sm:text-7xl">
            Understand AI <span className="text-gradient">visually</span>,
            <br /> not by memorising theory.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            {DESC}
          </p>
          <div className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-4 py-6">
                <div className="font-display text-3xl font-semibold text-gradient">{s.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-3xl font-semibold">Start with the heavy hitters</h2>
        <p className="mt-2 text-muted-foreground">
          The six topics that decide most senior AI interviews.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <Link
              key={t.slug}
              to="/topics/$slug"
              params={{ slug: t.slug }}
              className="glass glass-hover group rounded-3xl p-7"
            >
              <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                {t.category}
              </div>
              <h3 className="mt-4 text-xl font-semibold group-hover:text-gradient">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {t.pipeline.slice(0, 4).map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-glass-border px-2.5 py-1 text-[10px] text-muted-foreground"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  );
}
