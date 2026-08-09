import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, CheckCircle2, Circle, Clock3,
  Bookmark, BookmarkCheck, Layers, Filter, X,
  BookOpen, Zap, ChevronRight,
} from "lucide-react";
import { CATEGORIES, TOPICS } from "@/data/topics";
import { useUserDataStore } from "@/store/userDataStore";

export const Route = createFileRoute("/_dashboard/dashboard/topics")({
  head: () => ({ meta: [{ title: "Topic Library — AI Nexus" }] }),
  component: DashboardTopicsPage,
});

const STATUS_COLORS = {
  completed:  { dot: "bg-green-400",   text: "text-green-400",  border: "border-green-400/30",  bg: "bg-green-400/10"  },
  in_progress:{ dot: "bg-primary",     text: "text-primary",    border: "border-primary/30",    bg: "bg-primary/10"    },
  not_started:{ dot: "bg-muted-foreground/30", text: "text-muted-foreground", border: "border-glass-border", bg: "" },
};

function DashboardTopicsPage() {
  const [q, setQ]                   = useState("");
  const [cat, setCat]               = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const progressMap      = useUserDataStore((s) => s.progressMap);
  const addBookmark      = useUserDataStore((s) => s.addBookmark);
  const removeBookmark   = useUserDataStore((s) => s.removeBookmark);
  const isBookmarked     = useUserDataStore((s) => s.isBookmarked);
  const markTopicComplete = useUserDataStore((s) => s.markTopicComplete);
  const recordStudyTime  = useUserDataStore((s) => s.recordStudyTime);

  const stats = useMemo(() => ({
    total:      TOPICS.length,
    completed:  Object.values(progressMap).filter((p) => p.status === "completed").length,
    inProgress: Object.values(progressMap).filter((p) => p.status === "in_progress").length,
  }), [progressMap]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return TOPICS.filter((t) => {
      const matchCat    = cat === "All" || t.category === cat;
      const matchSearch = !needle || t.title.toLowerCase().includes(needle) || t.tagline.toLowerCase().includes(needle);
      const progress    = progressMap[t.slug];
      const matchStatus =
        statusFilter === "all" ||
        (statusFilter === "not_started"  && (!progress || progress.status === "not_started")) ||
        (statusFilter === "in_progress"  &&  progress?.status === "in_progress") ||
        (statusFilter === "completed"    &&  progress?.status === "completed");
      return matchCat && matchSearch && matchStatus;
    });
  }, [q, cat, statusFilter, progressMap]);

  const handleBookmarkToggle = (e: React.MouseEvent, topic: typeof TOPICS[0]) => {
    e.preventDefault();
    e.stopPropagation();
    if (isBookmarked(topic.slug)) {
      const bm = useUserDataStore.getState().bookmarks.find((b) => b.topicSlug === topic.slug);
      if (bm) removeBookmark(bm.id);
    } else {
      addBookmark({ kind: "topic", title: topic.title, description: topic.tagline, topicSlug: topic.slug });
    }
  };

  const handleStartStudy = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    recordStudyTime(slug, 5);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">

      {/* ── Header ──────────────────────────────────────────────── */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest mb-2">
            <Layers className="size-3.5" />
            Topic Library
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight">
            All <span className="text-gradient">Topics</span>
          </h1>
          <p className="mt-1.5 text-muted-foreground">
            {TOPICS.length} deep-dive modules · {stats.completed} completed · {stats.inProgress} in progress
          </p>
        </div>

        {/* Stat pills */}
        <div className="flex flex-wrap gap-2 shrink-0">
          {[
            { label: "Completed",   count: stats.completed,  color: "text-green-400",          bg: "bg-green-400/10",  border: "border-green-400/25" },
            { label: "In Progress", count: stats.inProgress, color: "text-primary",             bg: "bg-primary/10",    border: "border-primary/25"   },
            { label: "Remaining",   count: stats.total - stats.completed - stats.inProgress,
              color: "text-muted-foreground", bg: "", border: "border-glass-border" },
          ].map((s) => (
            <div key={s.label} className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs ${s.bg} ${s.border}`}>
              <div className={`size-1.5 rounded-full ${s.color.replace("text-", "bg-")}`} />
              <span className={`font-bold ${s.color}`}>{s.count}</span>
              <span className="text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Search + Filter bar ─────────────────────────────────── */}
      <div className="mb-6 space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search topics by name or description…"
              className="glass w-full rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/60 transition-colors"
            />
            {q && (
              <button onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="size-3.5" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters((f) => !f)}
            className={`glass flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm transition-colors ${showFilters ? "border-primary/50 text-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Filter className="size-4" />
            <span className="hidden sm:block">Filters</span>
          </button>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-1.5">
          {["All", ...CATEGORIES].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                cat === c
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-glass-border text-muted-foreground hover:text-foreground hover:border-glass-border/60"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Status filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="self-center text-xs text-muted-foreground mr-1">Status:</span>
                {[
                  { key: "all",         label: "All",         dot: "bg-muted-foreground/50" },
                  { key: "not_started", label: "Not Started", dot: "bg-muted-foreground/40" },
                  { key: "in_progress", label: "In Progress", dot: "bg-primary" },
                  { key: "completed",   label: "Completed",   dot: "bg-green-400" },
                ].map((s) => (
                  <button
                    key={s.key}
                    onClick={() => setStatusFilter(s.key)}
                    className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-all ${
                      statusFilter === s.key
                        ? "border-primary/50 bg-primary/10 text-primary"
                        : "border-glass-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className={`size-1.5 rounded-full ${s.dot}`} />
                    {s.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Results count ───────────────────────────────────────── */}
      <div className="mb-4 text-xs text-muted-foreground">
        Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {TOPICS.length} topics
      </div>

      {/* ── Topic Grid ──────────────────────────────────────────── */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((t, i) => {
            const progress  = progressMap[t.slug];
            const status    = progress?.status ?? "not_started";
            const bookmarked = isBookmarked(t.slug);
            const colors    = STATUS_COLORS[status];

            return (
              <motion.div
                key={t.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: Math.min(i * 0.03, 0.25), duration: 0.3 }}
              >
                <Link
                  to="/topics/$slug"
                  params={{ slug: t.slug }}
                  className="glass glass-hover group relative flex h-full flex-col rounded-2xl p-5 overflow-hidden"
                >
                  {/* Top accent line per status */}
                  <div className={`absolute inset-x-0 top-0 h-px ${
                    status === "completed"   ? "bg-green-400/60" :
                    status === "in_progress" ? "bg-neon-gradient" :
                    "bg-glass-border"
                  }`} />

                  {/* Header row */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className={`badge-pill ${colors.bg} ${colors.border} border ${colors.text}`}>
                        <div className={`size-1.5 rounded-full ${colors.dot}`} />
                        {status === "not_started" ? "Not Started" : status === "in_progress" ? "In Progress" : "Completed"}
                      </div>
                      <div className="mt-1.5 text-[10px] text-muted-foreground uppercase tracking-widest">{t.category} · {t.level}</div>
                    </div>
                    <button
                      onClick={(e) => handleBookmarkToggle(e, t)}
                      className="rounded-lg p-1.5 text-muted-foreground hover:text-primary transition-colors -mt-0.5 -mr-0.5"
                      title={bookmarked ? "Remove bookmark" : "Bookmark"}
                    >
                      {bookmarked
                        ? <BookmarkCheck className="size-4 text-primary" />
                        : <Bookmark className="size-4" />}
                    </button>
                  </div>

                  {/* Title & tagline */}
                  <h2 className="mt-3 text-base font-semibold leading-snug group-hover:text-primary transition-colors">
                    {t.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-2 flex-1">
                    {t.tagline}
                  </p>

                  {/* Progress bar */}
                  {status !== "not_started" && (
                    <div className="mt-4">
                      <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                        <span className="capitalize">{status.replace("_", " ")}</span>
                        <span>{progress?.percentage ?? 0}%</span>
                      </div>
                      <div className="h-1 rounded-full bg-glass-border overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${status === "completed" ? "bg-green-400" : "bg-neon-gradient"}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${progress?.percentage ?? 0}%` }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock3 className="size-3" />{t.minutes} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Zap className="size-3" />{t.simulators.length} sim
                      </span>
                    </div>

                    {/* CTA */}
                    {status === "not_started" ? (
                      <button
                        onClick={(e) => handleStartStudy(e, t.slug)}
                        className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-medium transition-colors"
                      >
                        <BookOpen className="size-3.5" /> Start
                      </button>
                    ) : status === "in_progress" ? (
                      <button
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); markTopicComplete(t.slug); }}
                        className="flex items-center gap-1 text-xs text-green-400 hover:text-green-300 font-medium transition-colors"
                      >
                        <CheckCircle2 className="size-3.5" /> Complete
                      </button>
                    ) : (
                      <span className="flex items-center gap-1 text-xs text-green-400 font-medium">
                        <CheckCircle2 className="size-3.5" /> Done
                      </span>
                    )}
                  </div>

                  {/* Hover arrow indicator */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="size-4 text-primary" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* ── Empty state ─────────────────────────────────────────── */}
      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-20 text-center"
        >
          <div className="grid size-14 place-items-center rounded-2xl bg-glass border border-glass-border mx-auto mb-4">
            <Search className="size-6 text-muted-foreground" />
          </div>
          <p className="font-semibold text-foreground">No topics found</p>
          <p className="text-sm text-muted-foreground mt-1">Try adjusting your search or filters.</p>
          <button
            onClick={() => { setQ(""); setCat("All"); setStatusFilter("all"); }}
            className="mt-4 rounded-full bg-primary/10 border border-primary/30 px-4 py-2 text-sm text-primary hover:bg-primary/20 transition-colors"
          >
            Clear filters
          </button>
        </motion.div>
      )}
    </div>
  );
}
