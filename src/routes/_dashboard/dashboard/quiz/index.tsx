import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, ChevronRight, Zap } from "lucide-react";
import { TOPICS, CATEGORIES } from "@/data/topics";
import { useAuthStore } from "@/store/authStore";
import { generateQuiz } from "@/services/quiz.service";
import type { QuizDifficulty, QuizSize } from "@/types/platform";

export const Route = createFileRoute("/_dashboard/dashboard/quiz/")({
  head: () => ({ meta: [{ title: "Quiz — AI Nexus" }] }),
  component: QuizSetupPage,
});

function QuizSetupPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<QuizDifficulty>("medium");
  const [questionCount, setQuestionCount] = useState<QuizSize>(10);
  const [filterCat, setFilterCat] = useState("All");

  const difficulties: { value: QuizDifficulty; label: string; color: string }[] = [
    { value: "easy", label: "Easy", color: "oklch(0.75 0.18 150)" },
    { value: "medium", label: "Medium", color: "oklch(0.7 0.19 265)" },
    { value: "hard", label: "Hard", color: "oklch(0.7 0.2 60)" },
    { value: "expert", label: "Expert", color: "oklch(0.63 0.22 20)" },
  ];

  const sizes: QuizSize[] = [5, 10, 20, 50];

  const filteredTopics = TOPICS.filter(
    (t) => filterCat === "All" || t.category === filterCat
  );

  const toggleTopic = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleAll = () => {
    if (selectedSlugs.length === filteredTopics.length) {
      setSelectedSlugs([]);
    } else {
      setSelectedSlugs(filteredTopics.map((t) => t.slug));
    }
  };

  const startQuiz = () => {
    if (!user || selectedSlugs.length === 0) return;
    const { questions, attempt } = generateQuiz(selectedSlugs, difficulty, questionCount, user.id);
    if (questions.length === 0) {
      alert("No questions available for selected topics. Try different topics or easier difficulty.");
      return;
    }
    // Store quiz in sessionStorage for the session page
    sessionStorage.setItem("nexus-active-quiz", JSON.stringify({ ...attempt, startedAt: Date.now() }));
    navigate({ to: "/dashboard/quiz/session" });
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-primary/15 border border-primary/30">
          <Brain className="size-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-semibold">Quiz</h1>
          <p className="text-sm text-muted-foreground">Test your knowledge across AI & ML topics</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr,320px]">
        {/* Topic selection */}
        <div className="glass rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Select Topics</h2>
            <button onClick={toggleAll} className="text-xs text-primary hover:text-primary/80">
              {selectedSlugs.length === filteredTopics.length ? "Deselect all" : "Select all"}
            </button>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {["All", ...CATEGORIES].map((c) => (
              <button
                key={c}
                onClick={() => setFilterCat(c)}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                  filterCat === c
                    ? "border-primary/50 bg-primary/15 text-foreground"
                    : "border-glass-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-2 sm:grid-cols-2 max-h-80 overflow-y-auto pr-1">
            {filteredTopics.map((t) => {
              const selected = selectedSlugs.includes(t.slug);
              return (
                <button
                  key={t.slug}
                  id={`quiz-topic-${t.slug}`}
                  onClick={() => toggleTopic(t.slug)}
                  className={`text-left rounded-xl border px-4 py-3 text-sm transition-all ${
                    selected
                      ? "border-primary/50 bg-primary/10 text-foreground"
                      : "border-glass-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                  }`}
                >
                  <div className="font-medium">{t.title}</div>
                  <div className="text-[10px] mt-0.5 opacity-70">{t.category} · {t.level}</div>
                </button>
              );
            })}
          </div>

          {selectedSlugs.length > 0 && (
            <p className="mt-3 text-xs text-primary">
              {selectedSlugs.length} topic{selectedSlugs.length > 1 ? "s" : ""} selected
            </p>
          )}
        </div>

        {/* Config panel */}
        <div className="space-y-5">
          {/* Difficulty */}
          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold mb-4">Difficulty</h3>
            <div className="grid grid-cols-2 gap-2">
              {difficulties.map((d) => (
                <button
                  key={d.value}
                  id={`quiz-diff-${d.value}`}
                  onClick={() => setDifficulty(d.value)}
                  className={`rounded-xl border py-2.5 text-sm font-medium transition-all ${
                    difficulty === d.value
                      ? "border-2 text-foreground"
                      : "border-glass-border text-muted-foreground hover:text-foreground"
                  }`}
                  style={difficulty === d.value ? { borderColor: d.color, backgroundColor: `${d.color}20` } : {}}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Question count */}
          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold mb-4">Questions</h3>
            <div className="grid grid-cols-2 gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  id={`quiz-size-${s}`}
                  onClick={() => setQuestionCount(s)}
                  className={`rounded-xl border py-2.5 text-sm font-medium transition-all ${
                    questionCount === s
                      ? "border-primary/50 bg-primary/10 text-foreground"
                      : "border-glass-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s} Qs
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="glass rounded-2xl p-5 space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Topics</span>
              <span className="font-medium text-foreground">{selectedSlugs.length}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Difficulty</span>
              <span className="font-medium text-foreground capitalize">{difficulty}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Questions</span>
              <span className="font-medium text-foreground">{questionCount}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Est. time</span>
              <span className="font-medium text-foreground">~{Math.round(questionCount * 1.2)} min</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            id="quiz-start"
            onClick={startQuiz}
            disabled={selectedSlugs.length === 0}
            className="w-full rounded-xl bg-neon-gradient py-3.5 text-sm font-medium text-primary-foreground shadow-[0_8px_32px_-12px_oklch(0.7_0.19_265)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Zap className="size-4" />
            Start Quiz
            <ChevronRight className="size-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
