import { createFileRoute, Link } from "@tanstack/react-router";
import { TrendingUp, Brain, ArrowRight } from "lucide-react";
import { useUserDataStore } from "@/store/userDataStore";
import { LEARNING_CATEGORIES } from "@/data/learningCategories";
import { useMemo } from "react";

export const Route = createFileRoute("/_dashboard/dashboard/progress")({
  component: ProgressPage,
});

function ProgressPage() {
  const xp = useUserDataStore((s) => s.xp);
  const progressMap = useUserDataStore((s) => s.progressMap);
  const streakData = useUserDataStore((s) => s.streakData);
  const quizHistory = useUserDataStore((s) => s.quizHistory);

  const stats = useMemo(() => {
    return useUserDataStore.getState().getStats();
  }, [xp, progressMap, streakData, quizHistory]);

  const { topicsCompleted, topicsInProgress, studyHoursTotal, quizAccuracy, interviewReadinessScore } = stats;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-glass-border pb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight flex items-center gap-3">
            <TrendingUp className="size-8 text-emerald-400" />
            Learning Progress & Analytics
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track category completion, quiz performance, and interview readiness.
          </p>
        </div>
        <Link
          to="/dashboard/topics"
          className="inline-flex items-center gap-2 rounded-xl bg-neon-gradient px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg hover:opacity-90 transition-opacity"
        >
          Continue Learning <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass rounded-2xl p-6 border border-glass-border">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Completed Topics</span>
          <p className="text-3xl font-bold text-emerald-400 mt-2">{topicsCompleted}</p>
          <p className="text-xs text-muted-foreground mt-1">{topicsInProgress} topics in progress</p>
        </div>
        <div className="glass rounded-2xl p-6 border border-glass-border">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Study Hours</span>
          <p className="text-3xl font-bold text-sky-400 mt-2">{studyHoursTotal} hrs</p>
          <p className="text-xs text-muted-foreground mt-1">Total learning time</p>
        </div>
        <div className="glass rounded-2xl p-6 border border-glass-border">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Quiz Accuracy</span>
          <p className="text-3xl font-bold text-purple-400 mt-2">{quizAccuracy}%</p>
          <p className="text-xs text-muted-foreground mt-1">Average quiz score</p>
        </div>
        <div className="glass rounded-2xl p-6 border border-glass-border">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Interview Readiness</span>
          <p className="text-3xl font-bold text-amber-400 mt-2">{interviewReadinessScore}%</p>
          <p className="text-xs text-muted-foreground mt-1">Based on topics & quiz scores</p>
        </div>
      </div>

      {/* Category Progress Breakdown */}
      <div className="glass rounded-3xl p-6 md:p-8 border border-glass-border space-y-6">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Brain className="size-5 text-primary" /> Category Completion Breakdown
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEARNING_CATEGORIES.map((cat) => {
            const completedInCat = cat.topics.filter((t) => {
              const p = progressMap[t.slug];
              return p?.status === "completed" || (p?.percentage ?? 0) === 100;
            }).length;
            const totalInCat = cat.topics.length;
            const percentage = Math.round((completedInCat / totalInCat) * 100);

            return (
              <div key={cat.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>{cat.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {completedInCat}/{totalInCat} ({percentage}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-neon-gradient transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
