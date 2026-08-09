import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame, Calendar, Trophy, Zap, Clock, ArrowRight } from "lucide-react";
import { useUserDataStore } from "@/store/userDataStore";
import { motion } from "framer-motion";

export const Route = createFileRoute("/_dashboard/dashboard/streak")({
  component: StreakPage,
});

function StreakPage() {
  const streakData = useUserDataStore((s) => s.streakData);
  const xp = useUserDataStore((s) => s.xp);
  const markDayStudied = useUserDataStore((s) => s.markDayStudied);

  const { currentStreak, longestStreak, totalStudyMinutes, activityLog } = streakData;
  const totalHours = Math.round(totalStudyMinutes / 60);

  const pastDays = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const dateStr = d.toISOString().split("T")[0]!;
    const isToday = i === 13;
    const hasActivity = activityLog.some((a) => a.date === dateStr && a.count > 0);
    return { dateStr, label: d.toLocaleDateString("en-US", { weekday: "short" }), isToday, hasActivity };
  });

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-glass-border pb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight flex items-center gap-3">
            <Flame className="size-8 text-orange-500 animate-pulse" />
            Learning Streak Engine
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Build consistency, earn bonus XP, and keep your daily streak active!
          </p>
        </div>
        <Link
          to="/dashboard/topics"
          className="inline-flex items-center gap-2 rounded-xl bg-neon-gradient px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg hover:opacity-90 transition-opacity"
        >
          Study a Topic <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Streak Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Current Streak</span>
            <Flame className="size-5 text-orange-400" />
          </div>
          <p className="text-4xl font-bold font-display text-orange-400 mt-3">{currentStreak} Days</p>
          <p className="text-xs text-muted-foreground mt-2">Log in daily to increase your streak</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Longest Streak</span>
            <Trophy className="size-5 text-amber-400" />
          </div>
          <p className="text-4xl font-bold font-display text-amber-400 mt-3">{longestStreak} Days</p>
          <p className="text-xs text-muted-foreground mt-2">Personal best streak record</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Time Studied</span>
            <Clock className="size-5 text-emerald-400" />
          </div>
          <p className="text-4xl font-bold font-display text-emerald-400 mt-3">{totalHours} Hours</p>
          <p className="text-xs text-muted-foreground mt-2">{totalStudyMinutes} total minutes logged</p>
        </motion.div>
      </div>

      {/* Activity Tracker */}
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-white/10 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Calendar className="size-5 text-primary" /> Daily Activity Tracker (Past 14 Days)
          </h2>
          <span className="text-xs font-mono text-primary bg-primary/10 px-2.5 py-1 rounded-lg border border-primary/20">
            {xp} Total XP
          </span>
        </div>

        <div className="grid grid-cols-7 sm:grid-cols-14 gap-2 pt-2">
          {pastDays.map((day) => (
            <button
              key={day.dateStr}
              onClick={() => {
                if (day.dateStr) markDayStudied(day.dateStr);
              }}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${
                day.hasActivity
                  ? "bg-orange-500/20 border-orange-500/50 text-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.3)]"
                  : "bg-white/[0.02] border-white/10 text-muted-foreground hover:bg-white/[0.05]"
              } ${day.isToday ? "ring-2 ring-primary" : ""}`}
              title={`${day.dateStr}: ${day.hasActivity ? "Active" : "Click to log study session"}`}
            >
              <Flame className={`size-5 mb-1 ${day.hasActivity ? "text-orange-400" : "text-muted-foreground/40"}`} />
              <span className="text-[11px] font-medium">{day.label}</span>
              {day.isToday && <span className="text-[9px] text-primary font-bold mt-0.5">Today</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
