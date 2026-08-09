import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Clock, Target, RefreshCw, Home, ChevronDown, ChevronUp } from "lucide-react";
import type { QuizAttempt } from "@/types/platform";

export const Route = createFileRoute("/_dashboard/dashboard/quiz/results")({
  head: () => ({ meta: [{ title: "Quiz Results — AI Nexus" }] }),
  component: QuizResultsPage,
});

function QuizResultsPage() {
  const [attempt] = useState<QuizAttempt | null>(() => {
    try {
      const raw = sessionStorage.getItem("nexus-quiz-result");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  if (!attempt) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="glass rounded-3xl p-12 text-center">
          <p className="text-muted-foreground">No quiz results found.</p>
          <Link to="/dashboard/quiz" className="mt-4 inline-flex rounded-full bg-neon-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground">
            Take a Quiz
          </Link>
        </div>
      </div>
    );
  }

  const correct = attempt.questions.filter((q, i) => attempt.answers[i] === q.correctIndex).length;
  const wrong = attempt.questions.length - correct;
  const accuracy = Math.round(attempt.accuracy);
  const minutes = Math.floor(attempt.timeTakenSeconds / 60);
  const seconds = attempt.timeTakenSeconds % 60;

  const getScoreColor = (acc: number) => {
    if (acc >= 80) return "oklch(0.75 0.18 150)";
    if (acc >= 60) return "oklch(0.7 0.19 265)";
    if (acc >= 40) return "oklch(0.7 0.2 60)";
    return "oklch(0.63 0.22 20)";
  };

  const scoreColor = getScoreColor(accuracy);

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      {/* Score card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-3xl p-8 text-center mb-8 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 size-64 rounded-full blur-3xl opacity-20" style={{ background: scoreColor }} />
        <div className="relative">
          <p className="text-sm text-muted-foreground uppercase tracking-widest">Quiz Complete</p>
          <div className="mt-4 mb-2">
            <span className="font-display text-7xl font-bold" style={{ color: scoreColor }}>{accuracy}</span>
            <span className="font-display text-3xl text-muted-foreground">%</span>
          </div>
          <p className="text-muted-foreground">
            {accuracy >= 80 ? "🎉 Excellent work!" : accuracy >= 60 ? "👍 Good job!" : accuracy >= 40 ? "📚 Keep studying!" : "💪 Don't give up!"}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="glass rounded-2xl p-4">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <CheckCircle2 className="size-4 text-green-400" />
                <span className="text-xl font-bold text-green-400">{correct}</span>
              </div>
              <p className="text-xs text-muted-foreground">Correct</p>
            </div>
            <div className="glass rounded-2xl p-4">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <XCircle className="size-4 text-destructive" />
                <span className="text-xl font-bold text-destructive">{wrong}</span>
              </div>
              <p className="text-xs text-muted-foreground">Wrong</p>
            </div>
            <div className="glass rounded-2xl p-4">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Clock className="size-4 text-primary" />
                <span className="text-xl font-bold text-primary">{minutes}:{seconds.toString().padStart(2, "0")}</span>
              </div>
              <p className="text-xs text-muted-foreground">Time taken</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action buttons */}
      <div className="flex gap-3 mb-8">
        <Link
          to="/dashboard/quiz"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-neon-gradient py-3 text-sm font-medium text-primary-foreground"
        >
          <RefreshCw className="size-4" /> Take Another
        </Link>
        <Link
          to="/dashboard"
          className="glass flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium hover:border-primary/40 transition-colors"
        >
          <Home className="size-4" /> Dashboard
        </Link>
      </div>

      {/* Question review */}
      <div className="glass rounded-3xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <Target className="size-4 text-primary" />
          <h2 className="font-semibold">Question Review</h2>
        </div>

        <div className="space-y-3">
          {attempt.questions.map((q, i) => {
            const userAnswer = attempt.answers[i];
            const isCorrect = userAnswer === q.correctIndex;
            const isExpanded = expandedIdx === i;

            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`rounded-2xl border p-4 ${
                  isCorrect ? "border-green-500/30 bg-green-500/5" : "border-destructive/30 bg-destructive/5"
                }`}
              >
                <button
                  onClick={() => setExpandedIdx(isExpanded ? null : i)}
                  className="w-full text-left flex items-start gap-3"
                >
                  {isCorrect
                    ? <CheckCircle2 className="size-4 text-green-400 shrink-0 mt-0.5" />
                    : <XCircle className="size-4 text-destructive shrink-0 mt-0.5" />
                  }
                  <span className="text-sm flex-1 leading-relaxed">{q.question}</span>
                  {isExpanded ? <ChevronUp className="size-4 text-muted-foreground shrink-0" /> : <ChevronDown className="size-4 text-muted-foreground shrink-0" />}
                </button>

                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 pl-7 space-y-2"
                  >
                    <div className="space-y-1">
                      {q.options.map((opt, oi) => (
                        <div
                          key={oi}
                          className={`rounded-lg px-3 py-2 text-xs ${
                            oi === q.correctIndex
                              ? "bg-green-500/15 text-green-300 border border-green-500/30"
                              : oi === userAnswer && !isCorrect
                                ? "bg-destructive/10 text-destructive border border-destructive/30"
                                : "text-muted-foreground"
                          }`}
                        >
                          {String.fromCharCode(65 + oi)}. {opt}
                          {oi === q.correctIndex && " ✓"}
                          {oi === userAnswer && !isCorrect && " (your answer)"}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 text-xs text-muted-foreground bg-glass rounded-lg p-3 leading-relaxed">
                      <span className="font-medium text-foreground">Explanation: </span>
                      {q.explanation}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
