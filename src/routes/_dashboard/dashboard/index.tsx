import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Flame,
  Target,
  ChevronRight,
  Brain,
  Play,
  Activity,
  Cpu,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useUserDataStore } from "@/store/userDataStore";
import { TOPICS, type Topic } from "@/data/topics";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/_dashboard/dashboard/")({
  head: () => ({ meta: [{ title: "AI Mission Control — AI Nexus" }] }),
  component: DashboardPage,
});

// ─── Study Activity Checkbox Calendar ───────────────────────────────────────

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

function StudyCheckboxCalendar() {
  const streakData = useUserDataStore((s) => s.streakData);
  const activityLog = useMemo(() => streakData?.activityLog ?? [], [streakData?.activityLog]);
  const markDayStudied = useUserDataStore((s) => s.markDayStudied);

  const [activeMonth, setActiveMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });

  const today = useMemo(() => new Date().toISOString().split("T")[0]!, []);

  const studiedSet = useMemo(
    () => new Set(activityLog.filter((a) => a.count > 0).map((a) => a.date)),
    [activityLog]
  );

  const { year, month } = activeMonth;
  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<{ day: number | null; dateStr: string | null }> = [
      ...Array.from({ length: firstDay }, () => ({ day: null, dateStr: null })),
      ...Array.from({ length: daysInMonth }, (_, i) => {
        const d = i + 1;
        const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        return { day: d, dateStr };
      }),
    ];
    return cells;
  }, [year, month]);

  const canGoPrev = () => {
    const limit = new Date();
    limit.setMonth(limit.getMonth() - 5);
    return new Date(year, month) > new Date(limit.getFullYear(), limit.getMonth());
  };
  const canGoNext = () => {
    const now = new Date();
    return new Date(year, month) < new Date(now.getFullYear(), now.getMonth());
  };

  const navigate = (dir: -1 | 1) => {
    setActiveMonth(({ year: y, month: m }) => {
      const d = new Date(y, m + dir);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  const handleToggle = (dateStr: string | null) => {
    if (!dateStr || dateStr > today) return;
    if (studiedSet.has(dateStr)) return;
    markDayStudied(dateStr);
  };

  const monthlyCount = calendarDays.filter(
    (c) => c.dateStr && studiedSet.has(c.dateStr)
  ).length;

  return (
    <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold flex items-center gap-2">
            <Activity className="size-4 text-cyan-400" /> Neural Activity Log
          </h3>
          <p className="text-xs text-muted-foreground">
            {monthlyCount} active study days logged in {MONTH_NAMES[month] ?? "Month"} {year}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(-1)}
            disabled={!canGoPrev()}
            className="rounded-lg border border-white/10 p-1 text-xs text-muted-foreground hover:bg-white/10 disabled:opacity-30"
          >
            ←
          </button>
          <span className="font-mono text-xs font-semibold px-2">
            {MONTH_NAMES[month] ?? "Month"} {year}
          </span>
          <button
            onClick={() => navigate(1)}
            disabled={!canGoNext()}
            className="rounded-lg border border-white/10 p-1 text-xs text-muted-foreground hover:bg-white/10 disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center font-mono text-[10px] text-muted-foreground font-semibold">
        {DAY_LABELS.map((d, i) => (
          <div key={i}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {calendarDays.map((cell, idx) => {
          if (!cell.day || !cell.dateStr) {
            return <div key={idx} className="aspect-square" />;
          }

          const isStudied = studiedSet.has(cell.dateStr);
          const isToday = cell.dateStr === today;
          const isFuture = cell.dateStr > today;

          return (
            <button
              key={cell.dateStr}
              onClick={() => handleToggle(cell.dateStr)}
              disabled={isFuture}
              className={`aspect-square rounded-xl border flex flex-col items-center justify-center text-[10px] font-mono transition-all ${
                isStudied
                  ? "bg-cyan-500/20 border-cyan-500/60 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)] font-bold"
                  : isFuture
                  ? "bg-white/[0.01] border-white/5 text-muted-foreground/30 cursor-not-allowed"
                  : "bg-white/[0.03] border-white/10 text-muted-foreground hover:border-primary/50 hover:bg-white/10"
              } ${isToday ? "ring-2 ring-primary" : ""}`}
            >
              <span>{cell.day}</span>
              {isStudied && <span className="size-1 rounded-full bg-cyan-400 mt-0.5" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Dashboard Page Component ──────────────────────────────────────────

function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const xp = useUserDataStore((s) => s.xp);
  const progressMap = useUserDataStore((s) => s.progressMap);
  const streakData = useUserDataStore((s) => s.streakData);
  const quizHistory = useUserDataStore((s) => s.quizHistory);

  // Safely compute stats without re-creating unmemoized object references inside selector
  const stats = useMemo(() => {
    return useUserDataStore.getState().getStats();
  }, [xp, progressMap, streakData, quizHistory]);

  const streak = streakData?.currentStreak ?? 1;

  const nextTopic: Topic = useMemo(() => {
    const uncompleted = TOPICS.filter(
      (t) => progressMap[t.slug]?.status !== "completed"
    );
    const fallback = TOPICS[0] ?? {
      slug: "artificial-intelligence",
      title: "Artificial Intelligence",
      category: "Foundations",
      level: "Foundation",
      minutes: 30,
      tagline: "Explore the core AI concepts.",
      intro: "",
      visual: "",
      pipeline: [],
      applications: [],
      advantages: [],
      disadvantages: [],
      mistakes: [],
      cheatsheet: [],
      interview: [],
      projects: [],
      tips: [],
      resources: {},
      simulators: [],
    };
    return uncompleted[0] ?? fallback;
  }, [progressMap]);

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 relative">
      {/* MISSION CONTROL HUD HEADER */}
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-white/10 relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="hud-badge">
              <Cpu className="size-3.5 text-cyan-400 animate-spin" /> Neural Core Active
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              Sys: Online 99.98%
            </span>
          </div>

          <h1 className="text-2xl md:text-4xl font-bold font-display tracking-tight">
            Welcome, <span className="text-gradient">{user?.fullName || "Operator"}</span>
          </h1>

          <p className="text-sm text-muted-foreground max-w-xl">
            AI Mission Control HUD. Monitor neural learning progress, execute study modules, and optimize model readiness.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to={`/topics/${nextTopic.slug}` as any}
            className="neon-button inline-flex items-center gap-2.5 px-6 py-3 text-sm shadow-[0_0_25px_rgba(59,130,246,0.5)]"
          >
            <Play className="size-4 fill-white" /> Continue Next Module
          </Link>
        </div>
      </div>

      {/* METRICS HUD CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-muted-foreground mb-3">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold">Total XP</span>
            <Sparkles className="size-5 text-amber-400" />
          </div>
          <p className="text-3xl font-bold font-display text-gradient">{stats.xp} XP</p>
          <p className="text-xs text-muted-foreground mt-1 font-mono">Level {stats.level} Engineer</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-muted-foreground mb-3">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold">Active Streak</span>
            <Flame className="size-5 text-orange-400" />
          </div>
          <p className="text-3xl font-bold font-display text-orange-400">{streak} Days</p>
          <p className="text-xs text-muted-foreground mt-1 font-mono">Consistency Streak</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-muted-foreground mb-3">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold">Topics Mastered</span>
            <CheckCircle className="size-5 text-emerald-400" />
          </div>
          <p className="text-3xl font-bold font-display text-emerald-400">{stats.topicsCompleted}</p>
          <p className="text-xs text-muted-foreground mt-1 font-mono">{stats.topicsInProgress} In Progress</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-muted-foreground mb-3">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold">Readiness Score</span>
            <Target className="size-5 text-purple-400" />
          </div>
          <p className="text-3xl font-bold font-display text-purple-400">{stats.interviewReadinessScore}%</p>
          <p className="text-xs text-muted-foreground mt-1 font-mono">Interview Target Matrix</p>
        </motion.div>
      </div>

      {/* AI RECOMMENDATION & KNOWLEDGE GRAPH HUD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 md:p-8 border border-cyan-500/30 relative overflow-hidden space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="size-5 text-cyan-400" />
              <h2 className="text-base font-bold tracking-tight">AI Next Recommended Module</h2>
            </div>
            <span className="hud-badge">Priority: High</span>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-semibold">
                {nextTopic.category} • {nextTopic.level}
              </span>
              <h3 className="text-xl font-bold font-display text-foreground">{nextTopic.title}</h3>
              <p className="text-xs text-muted-foreground line-clamp-2 max-w-lg leading-relaxed">
                {nextTopic.tagline}
              </p>
            </div>

            <Link
              to={`/topics/${nextTopic.slug}` as any}
              className="neon-button shrink-0 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold"
            >
              Start Module <ChevronRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {TOPICS.slice(0, 4).map((top) => (
              <Link
                key={top.slug}
                to={`/topics/${top.slug}` as any}
                className="p-3 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-primary/50 hover:bg-white/[0.05] transition-all group"
              >
                <p className="text-[10px] font-mono text-muted-foreground uppercase">{top.category}</p>
                <p className="text-xs font-bold group-hover:text-primary transition-colors truncate mt-0.5">
                  {top.title}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <StudyCheckboxCalendar />
        </div>
      </div>
    </div>
  );
}
