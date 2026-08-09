import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BarChart2, Flame, BookOpen, Zap, Crown, Medal } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useUserDataStore } from "@/store/userDataStore";

export const Route = createFileRoute("/_dashboard/dashboard/leaderboard")({
  head: () => ({ meta: [{ title: "Leaderboard — AI Nexus" }] }),
  component: LeaderboardPage,
});

// Generate mock leaderboard entries with the real user included
function useMockLeaderboard() {
  const user = useAuthStore((s) => s.user);
  const xp = useUserDataStore((s) => s.xp);
  const progressMap = useUserDataStore((s) => s.progressMap);
  const currentStreak = useUserDataStore((s) => s.streakData.currentStreak);
  const topicsCompleted = Object.values(progressMap).filter((p) => p.status === "completed").length;
  const stats = { xp, currentStreak, topicsCompleted };


  const mockUsers = [
    { username: "dark_ai", fullName: "Dark AI", xp: 4800, streak: 45, topics: 28 },
    { username: "ml_ninja", fullName: "ML Ninja", xp: 4200, streak: 32, topics: 24 },
    { username: "karthikeshwar", fullName: "Karthikeshwar", xp: 3900, streak: 28, topics: 22 },
    { username: "tensor_flow99", fullName: "TensorFlow99", xp: 3500, streak: 21, topics: 20 },
    { username: "llm_builder", fullName: "LLM Builder", xp: 3200, streak: 18, topics: 18 },
    { username: "ai_explorer", fullName: "AI Explorer", xp: 2900, streak: 15, topics: 16 },
    { username: "deep_thinker", fullName: "Deep Thinker", xp: 2600, streak: 12, topics: 14 },
    { username: "rag_master", fullName: "RAG Master", xp: 2300, streak: 10, topics: 12 },
    { username: "neuro_net", fullName: "Neuro Net", xp: 1900, streak: 7, topics: 10 },
    { username: "py_wizard", fullName: "Py Wizard", xp: 1500, streak: 5, topics: 8 },
  ];

  const allEntries = user
    ? [
        ...mockUsers,
        {
          username: user.username,
          fullName: user.fullName,
          xp: stats.xp,
          streak: stats.currentStreak,
          topics: stats.topicsCompleted,
        },
      ]
    : mockUsers;

  return allEntries
    .sort((a, b) => b.xp - a.xp)
    .map((e, i) => ({ ...e, rank: i + 1 }));
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) return <Crown className="size-5 text-yellow-400" />;
  if (rank === 2) return <Medal className="size-5 text-slate-300" />;
  if (rank === 3) return <Medal className="size-5 text-amber-600" />;
  return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>;
}

function LeaderboardPage() {
  const user = useAuthStore((s) => s.user);
  const entries = useMockLeaderboard();

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-primary/15 border border-primary/30">
          <BarChart2 className="size-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-semibold">Leaderboard</h1>
          <p className="text-sm text-muted-foreground">Top learners on AI Nexus</p>
        </div>
      </div>

      {/* Top 3 podium */}
      <div className="mb-8 flex items-end justify-center gap-4">
        {[entries[1], entries[0], entries[2]].map((e, i) => {
          if (!e) return null;
          const heights = ["h-24", "h-32", "h-20"];
          return (
            <motion.div
              key={e.username}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <div className={`grid size-12 place-items-center rounded-2xl text-lg font-bold text-primary-foreground ${
                e.rank === 1 ? "bg-neon-gradient" : "bg-glass-border"
              }`}>
                {e.fullName.charAt(0).toUpperCase()}
              </div>
              <p className="text-xs font-medium">{e.username}</p>
              <p className="text-[10px] text-muted-foreground">{e.xp} XP</p>
              <div className={`${heights[i]} w-20 rounded-t-xl flex items-end justify-center pb-2 ${
                e.rank === 1 ? "bg-neon-gradient" :
                e.rank === 2 ? "bg-primary/30 border border-primary/30" :
                "bg-accent/30 border border-accent/30"
              }`}>
                <span className="text-white font-bold text-xl">#{e.rank}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full table */}
      <div className="glass rounded-3xl overflow-hidden">
        <div className="grid grid-cols-[auto,1fr,auto,auto,auto] gap-4 px-5 py-3 border-b border-glass-border text-[10px] uppercase tracking-widest text-muted-foreground">
          <span>Rank</span>
          <span>Learner</span>
          <span className="text-right">Streak</span>
          <span className="text-right">Topics</span>
          <span className="text-right">XP</span>
        </div>
        {entries.map((entry, i) => {
          const isMe = entry.username === user?.username;
          return (
            <motion.div
              key={entry.username}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`grid grid-cols-[auto,1fr,auto,auto,auto] gap-4 items-center px-5 py-4 border-b border-glass-border last:border-0 transition-colors ${
                isMe ? "bg-primary/8" : "hover:bg-glass"
              }`}
            >
              <div className="flex items-center justify-center w-8">
                <RankBadge rank={entry.rank} />
              </div>
              <div className="flex items-center gap-3 overflow-hidden">
                <div className={`grid size-9 shrink-0 place-items-center rounded-xl text-sm font-bold text-primary-foreground ${
                  entry.rank <= 3 ? "bg-neon-gradient" : "bg-glass-border text-muted-foreground"
                }`}>
                  {entry.fullName.charAt(0).toUpperCase()}
                </div>
                <div className="overflow-hidden">
                  <p className={`text-sm font-medium truncate ${isMe ? "text-gradient" : ""}`}>
                    {entry.fullName} {isMe && <span className="text-xs text-primary ml-1">(you)</span>}
                  </p>
                  <p className="text-[10px] text-muted-foreground">@{entry.username}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 justify-end text-sm">
                <Flame className="size-3.5 text-orange-400" />
                <span className="font-medium">{entry.streak}</span>
              </div>
              <div className="flex items-center gap-1 justify-end text-sm">
                <BookOpen className="size-3.5 text-primary" />
                <span className="font-medium">{entry.topics}</span>
              </div>
              <div className="flex items-center gap-1 justify-end">
                <Zap className="size-3.5 text-primary" />
                <span className={`text-sm font-bold ${isMe ? "text-gradient" : ""}`}>{entry.xp}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
