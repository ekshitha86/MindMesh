import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/Shell";
import { TOPIC_MAP, TOPICS, relatedTopics, type Topic } from "@/data/topics";
import { useState } from "react";
import { TopicHeroVisualization } from "@/components/shared/TopicHeroVisualization";

export const Route = createFileRoute("/topics/$slug")({
  loader: ({ params }) => {
    const slug = params.slug;
    const topic: Topic = TOPIC_MAP.get(slug) ?? TOPICS.find((t) => t.slug === slug) ?? {
      slug: slug,
      title: slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
      category: "Foundations",
      level: "Foundation",
      minutes: 30,
      tagline: `Mastering ${slug.split("-").join(" ")} concepts for production & interviews.`,
      intro: `Comprehensive architectural guide to ${slug.split("-").join(" ")}. Explore pipeline dynamics, optimizations, and interview preparation.`,
      visual: "",
      pipeline: ["Data Input", "Neural Architecture", "Optimization & Loss", "Model Output"],
      applications: ["Enterprise Systems", "Production AI Pipelines"],
      advantages: ["High Efficiency", "Scalable Performance"],
      disadvantages: ["Requires Fine-tuning", "Resource Intensive"],
      mistakes: ["Overfitting on Validation Set", "Neglecting Data Quality"],
      cheatsheet: ["Core Architecture", "Hyperparameter Selection"],
      interview: [{ q: `Explain the key concepts of ${slug.split("-").join(" ")}?`, a: "Detailed architectural breakdown and interview-ready answer." }],
      projects: ["Build a Custom Prototype"],
      tips: ["Focus on practical engineering implementations"],
      resources: {},
      simulators: [],
    };
    return { topic };
  },
  head: ({ loaderData }) => {
    const t = loaderData?.topic;
    const title = t ? `${t.title} — AI Nexus` : "Topic — AI Nexus";
    return {
      meta: [
        { title },
        { name: "description", content: t?.tagline ?? "Learn AI topics" },
        { property: "og:title", content: title },
      ],
    };
  },
  component: TopicPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="glass-card rounded-3xl p-7 border border-white/10">
      <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-cyan-400">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

function PipelineFlow({ steps }: { steps: string[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((s, i) => (
          <button
            key={s}
            onClick={() => setActive(i)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
              active === i
                ? "border-primary bg-primary/20 text-primary shadow-[0_0_12px_rgba(99,102,241,0.3)]"
                : "border-white/10 bg-white/[0.02] text-muted-foreground hover:text-foreground"
            }`}
          >
            {i + 1}. {s}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-white/[0.02] border border-white/10 p-5 text-sm text-foreground">
        <span className="font-mono text-xs text-cyan-400 font-bold">Step {active + 1}: </span>
        {steps[active]}
      </div>
    </div>
  );
}

function TopicPage() {
  const { topic } = Route.useLoaderData();
  const related = relatedTopics(topic);

  return (
    <Shell>
      <div className="mx-auto max-w-5xl px-6 py-12 space-y-8">
        {/* Topic Header */}
        <div className="glass-card rounded-3xl p-8 border border-white/10 relative overflow-hidden space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold">
            <span>{topic.category}</span>
            <span>•</span>
            <span>{topic.level}</span>
            <span>•</span>
            <span>{topic.minutes} min read</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-display text-gradient">{topic.title}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">{topic.tagline}</p>
        </div>

        {/* Dynamic Topic Visualization */}
        <TopicHeroVisualization category={topic.category} topicTitle={topic.title} />

        {/* Introduction */}
        <Section title="Overview & Fundamentals">
          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">{topic.intro}</p>
        </Section>

        {/* Pipeline Architecture */}
        {topic.pipeline && topic.pipeline.length > 0 && (
          <Section title="Execution Pipeline">
            <PipelineFlow steps={topic.pipeline} />
          </Section>
        )}

        {/* Key Advantages & Applications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topic.advantages && topic.advantages.length > 0 && (
            <Section title="Key Advantages">
              <Bullets items={topic.advantages} />
            </Section>
          )}
          {topic.applications && topic.applications.length > 0 && (
            <Section title="Real-World Applications">
              <Bullets items={topic.applications} />
            </Section>
          )}
        </div>

        {/* Common Pitfalls & Mistakes */}
        {topic.mistakes && topic.mistakes.length > 0 && (
          <Section title="Common Engineering Mistakes">
            <Bullets items={topic.mistakes} />
          </Section>
        )}

        {/* Interview Q&A Preparation */}
        {topic.interview && topic.interview.length > 0 && (
          <Section title="Senior Interview Q&A">
            <div className="space-y-4">
              {topic.interview.map((item, idx) => (
                <div key={idx} className="rounded-2xl bg-white/[0.02] border border-white/10 p-5 space-y-2">
                  <p className="text-sm font-bold text-foreground">Q: {item.q}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">A: {item.a}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Related Topics */}
        {related.length > 0 && (
          <div className="pt-6 border-t border-white/10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Related Topics</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to="/topics/$slug"
                  params={{ slug: rel.slug }}
                  className="glass-card rounded-2xl p-4 border border-white/10 hover:border-primary/50 transition-all group"
                >
                  <p className="text-[10px] font-mono text-cyan-400 uppercase">{rel.category}</p>
                  <p className="text-sm font-bold group-hover:text-primary transition-colors truncate mt-1">{rel.title}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}