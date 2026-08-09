import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/site/Shell";
import { CATEGORIES, TOPICS } from "@/data/topics";

export const Route = createFileRoute("/topics/")({
  head: () => ({
    meta: [
      { title: "AI & ML Topic Library — AI Nexus" },
      { name: "description", content: "Transformers, RAG, agents, CNNs and more — each with simulators, math, interview questions and curated resources." },
      { property: "og:title", content: "AI & ML Topic Library — AI Nexus" },
      { property: "og:description", content: "Interactive lessons on transformers, RAG, agents, CNNs and the full AI interview syllabus." },
    ],
  }),
  component: TopicsPage,
});

function TopicsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return TOPICS.filter(
      (t) =>
        (cat === "All" || t.category === cat) &&
        (!needle ||
          t.title.toLowerCase().includes(needle) ||
          t.tagline.toLowerCase().includes(needle) ||
          t.category.toLowerCase().includes(needle)),
    );
  }, [q, cat]);

  return (
    <Shell>
      <section className="mx-auto max-w-7xl px-6 pt-16">
        <h1 className="text-4xl font-semibold sm:text-5xl">
          Topic <span className="text-gradient">library</span>
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          {TOPICS.length} deep-dive modules. Every one ships with visual explanations, mathematics,
          simulators, interview questions and curated papers.
        </p>

        <div className="mt-8 flex flex-col gap-4">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search attention, RAG, LoRA, backprop…"
            className="glass w-full rounded-2xl px-5 py-3.5 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50"
          />
          <div className="flex flex-wrap gap-2">
            {["All", ...CATEGORIES].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                  cat === c
                    ? "border-primary/50 bg-primary/15 text-foreground"
                    : "border-glass-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <Link
              key={t.slug}
              to="/topics/$slug"
              params={{ slug: t.slug }}
              className="glass glass-hover group rounded-3xl p-6"
            >
              <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-muted-foreground">
                <span>{t.category}</span>
                <span>{t.level}</span>
              </div>
              <h2 className="mt-4 text-xl font-semibold group-hover:text-gradient">{t.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.tagline}</p>
              <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                <span>{t.minutes} min</span>
                <span>{t.simulators.length} simulators</span>
              </div>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="mt-16 text-center text-muted-foreground">No topics match that search.</p>
        )}
      </section>
    </Shell>
  );
}