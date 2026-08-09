import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Trophy, Lock, Zap } from "lucide-react";
import { useUserDataStore } from "@/store/userDataStore";
import type { Achievement } from "@/types/platform";

export const Route = createFileRoute("/_dashboard/dashboard/achievements")({
  head: () => ({ meta: [{ title: "Achievements — AI Nexus" }] }),
  component: AchievementsPage,
});

function AchievementCard({ achievement, index }: { achievement: Achievement; index: number }) {
  const unlocked = !!achievement.unlockedAt;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.07, duration: 0.3 }}
      className={`glass rounded-2xl p-5 transition-all ${
        unlocked ? "border-primary/30 bg-primary/5" : "opacity-50"
      }`}
    >
      <div className="flex items-start gap-4">
        <div className={`grid size-14 shrink-0 place-items-center rounded-2xl text-3xl ${
          unlocked ? "bg-primary/15 border border-primary/30" : "bg-glass-border"
        }`}>
          {unlocked ? achievement.icon : <Lock className="size-6 text-muted-foreground" />}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">{achievement.title}</h3>
            <span className={`flex items-center gap-1 text-xs font-medium ${unlocked ? "text-primary" : "text-muted-foreground"}`}>
              <Zap className="size-3" /> {achievement.xpReward} XP
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{achievement.description}</p>
          {unlocked && achievement.unlockedAt && (
            <p className="mt-2 text-[10px] text-muted-foreground">
              Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function AchievementsPage() {
  const achievements = useUserDataStore((s) => s.achievements);
  const xp = useUserDataStore((s) => s.xp);
  const unlocked = achievements.filter((a) => a.unlockedAt);
  const locked = achievements.filter((a) => !a.unlockedAt);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-primary/15 border border-primary/30">
          <Trophy className="size-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-semibold">Achievements</h1>
          <p className="text-sm text-muted-foreground">{unlocked.length}/{achievements.length} unlocked · {xp} XP earned</p>
        </div>
      </div>

      {/* Progress */}
      <div className="glass rounded-2xl p-5 mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium">Overall Progress</span>
          <span className="text-sm text-gradient font-bold">{unlocked.length}/{achievements.length}</span>
        </div>
        <div className="h-2.5 rounded-full bg-glass-border overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(unlocked.length / achievements.length) * 100}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full rounded-full bg-neon-gradient"
          />
        </div>
      </div>

      {unlocked.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Unlocked ({unlocked.length})</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {unlocked.map((a, i) => <AchievementCard key={a.id} achievement={a} index={i} />)}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Locked ({locked.length})</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {locked.map((a, i) => <AchievementCard key={a.id} achievement={a} index={i} />)}
        </div>
      </section>
    </div>
  );
}
