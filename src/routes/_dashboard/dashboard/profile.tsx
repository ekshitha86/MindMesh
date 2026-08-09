import { createFileRoute, Link } from "@tanstack/react-router";
import { Trophy, Sparkles, Flame, Settings } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useUserDataStore } from "@/store/userDataStore";
import { useMemo } from "react";

export const Route = createFileRoute("/_dashboard/dashboard/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const xp = useUserDataStore((s) => s.xp);
  const achievements = useUserDataStore((s) => s.achievements);
  const progressMap = useUserDataStore((s) => s.progressMap);
  const streakData = useUserDataStore((s) => s.streakData);
  const quizHistory = useUserDataStore((s) => s.quizHistory);

  const stats = useMemo(() => {
    return useUserDataStore.getState().getStats();
  }, [xp, progressMap, streakData, quizHistory]);

  const level = Math.floor(xp / 500) + 1;
  const unlockedAchievements = achievements.filter((a) => a.unlockedAt !== null);

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="glass rounded-3xl p-6 md:p-8 border border-glass-border flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
        <div className="grid size-20 place-items-center rounded-3xl bg-neon-gradient text-3xl font-bold text-primary-foreground shadow-[0_0_24px_rgba(99,102,241,0.5)]">
          {user?.fullName?.charAt(0)?.toUpperCase() ?? "U"}
        </div>
        <div className="text-center sm:text-left space-y-1">
          <h1 className="text-2xl font-bold font-display">{user?.fullName}</h1>
          <p className="text-sm text-muted-foreground">@{user?.username} • {user?.email}</p>
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 pt-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-xl border border-amber-400/20 font-mono">
              <Sparkles className="size-3.5" /> Level {level}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-xl border border-primary/20 font-mono">
              {xp} XP
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-400 bg-orange-400/10 px-2.5 py-1 rounded-xl border border-orange-400/20 font-mono">
              <Flame className="size-3.5" /> {stats.currentStreak} Day Streak
            </span>
          </div>
        </div>
        <Link
          to="/dashboard/settings"
          className="sm:ml-auto inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold hover:bg-white/20 transition-colors"
        >
          <Settings className="size-4" /> Edit Profile
        </Link>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-6 border border-glass-border">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Topics Completed</span>
          <p className="text-3xl font-bold text-emerald-400 mt-2">{stats.topicsCompleted}</p>
        </div>
        <div className="glass rounded-2xl p-6 border border-glass-border">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Unlocked Badges</span>
          <p className="text-3xl font-bold text-amber-400 mt-2">{unlockedAchievements.length}</p>
        </div>
        <div className="glass rounded-2xl p-6 border border-glass-border">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Interview Score</span>
          <p className="text-3xl font-bold text-purple-400 mt-2">{stats.interviewReadinessScore}%</p>
        </div>
      </div>

      {/* Unlocked Badges */}
      <div className="glass rounded-3xl p-6 md:p-8 border border-glass-border space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Trophy className="size-5 text-amber-400" /> Recent Achievements & Badges
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {unlockedAchievements.map((ach) => (
            <div key={ach.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-3">
              <span className="text-2xl">{ach.icon}</span>
              <div>
                <p className="text-sm font-semibold">{ach.title}</p>
                <p className="text-xs text-muted-foreground">{ach.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
