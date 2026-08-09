import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { CheckSquare, Search, ArrowUpDown, Clock, Calendar, BarChart2, Award } from "lucide-react";
import { useUserDataStore } from "@/store/userDataStore";
import { TOPIC_MAP } from "@/data/topics";

export const Route = createFileRoute("/_dashboard/dashboard/completed")({
  head: () => ({ meta: [{ title: "Completed Topics — AI Nexus" }] }),
  component: CompletedPage,
});

type SortKey = "date" | "category" | "title";

function CompletedPage() {
  const progressMap = useUserDataStore((s) => s.progressMap);
  const quizHistory = useUserDataStore((s) => s.quizHistory);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortAsc, setSortAsc] = useState(false);

  const completedTopics = useMemo(() => {
    return Object.entries(progressMap)
      .filter(([, p]) => p.status === "completed")
      .map(([slug, p]) => {
        const topic = TOPIC_MAP.get(slug);
        const quizAttempt = quizHistory.find((q) => q.topicSlugs.includes(slug));
        return {
          slug,
          title: topic?.title ?? slug,
          category: topic?.category ?? "Unknown",
          level: topic?.level ?? "—",
          completedAt: p.completedAt ?? 0,
          timeSpent: p.timeSpentMinutes ?? 0,
          quizScore: quizAttempt ? Math.round(quizAttempt.accuracy) : null,
          hasCertificate: false, // unlocked separately
        };
      })
      .filter((t) =>
        !search ||
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => {
        let cmp = 0;
        if (sortKey === "date") cmp = b.completedAt - a.completedAt;
        if (sortKey === "category") cmp = a.category.localeCompare(b.category);
        if (sortKey === "title") cmp = a.title.localeCompare(b.title);
        return sortAsc ? -cmp : cmp;
      });
  }, [progressMap, quizHistory, search, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc((a) => !a);
    else { setSortKey(key); setSortAsc(false); }
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-primary/15 border border-primary/30">
          <CheckSquare className="size-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-semibold">Completed Topics</h1>
          <p className="text-sm text-muted-foreground">{completedTopics.length} topic{completedTopics.length !== 1 ? "s" : ""} completed</p>
        </div>
      </div>

      {/* Search + Sort */}
      <div className="mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search completed topics…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="glass w-full rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50"
          />
        </div>
        <div className="flex gap-2">
          {(["date", "category", "title"] as SortKey[]).map((key) => (
            <button
              key={key}
              onClick={() => toggleSort(key)}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs transition-colors ${
                sortKey === key ? "border-primary/50 bg-primary/10 text-foreground" : "border-glass-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <ArrowUpDown className="size-3" />
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {completedTopics.length === 0 ? (
        <div className="glass rounded-3xl p-16 text-center">
          <CheckSquare className="mx-auto size-12 text-muted-foreground opacity-40 mb-4" />
          <h2 className="font-display text-lg font-semibold">No completed topics yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">Mark topics as complete as you study them.</p>
          <Link to="/dashboard/topics" className="mt-6 inline-flex items-center gap-2 rounded-full bg-neon-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground">
            Start learning →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {completedTopics.map((t, i) => (
            <motion.div
              key={t.slug}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass glass-hover rounded-2xl p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                    <span>{t.category}</span>
                    <span>•</span>
                    <span>{t.level}</span>
                  </div>
                  <Link
                    to="/topics/$slug"
                    params={{ slug: t.slug }}
                    className="font-medium hover:text-gradient transition-all"
                  >
                    {t.title}
                  </Link>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  {t.timeSpent > 0 && (
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5" /> {t.timeSpent}m
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <Calendar className="size-3.5" />
                    {t.completedAt ? new Date(t.completedAt).toLocaleDateString() : "—"}
                  </span>
                  {t.quizScore !== null && (
                    <span className="flex items-center gap-1.5">
                      <BarChart2 className="size-3.5" /> {t.quizScore}%
                    </span>
                  )}
                  <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium ${
                    t.hasCertificate ? "bg-primary/15 text-primary border border-primary/30" : "bg-glass-border text-muted-foreground"
                  }`}>
                    <Award className="size-3" />
                    {t.hasCertificate ? "Certificate" : "No cert"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
