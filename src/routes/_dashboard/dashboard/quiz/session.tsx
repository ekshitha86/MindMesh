import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ChevronRight, Flag } from "lucide-react";
import type { QuizAttempt } from "@/types/platform";
import { scoreQuiz } from "@/services/quiz.service";
import { useUserDataStore } from "@/store/userDataStore";
import { generateId } from "@/lib/auth-utils";

export const Route = createFileRoute("/_dashboard/dashboard/quiz/session")({
  head: () => ({ meta: [{ title: "Quiz in Progress — AI Nexus" }] }),
  component: QuizSessionPage,
});

function useTimer(initialSeconds: number) {
  const [seconds, setSeconds] = useState(initialSeconds);
  useEffect(() => {
    const interval = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(interval);
  }, []);
  const formatted = `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
  return { seconds, formatted };
}

function QuizSessionPage() {
  const navigate = useNavigate();
  const saveQuizAttempt = useUserDataStore((s) => s.saveQuizAttempt);
  const recordActivity = useUserDataStore((s) => s.recordActivity);

  const [attempt, setAttempt] = useState<QuizAttempt | null>(() => {
    try {
      const raw = sessionStorage.getItem("nexus-active-quiz");
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const startTime = useState(() => Date.now())[0];
  const { formatted: timerFormatted, seconds: timerSeconds } = useTimer(attempt ? attempt.questions.length * 90 : 600);

  useEffect(() => {
    if (attempt) {
      setAnswers(new Array(attempt.questions.length).fill(null));
    }
  }, [attempt]);

  const handleFinish = useCallback((finalAnswers: (number | null)[]) => {
    if (!attempt) return;
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    const completedAttempt: QuizAttempt = {
      ...attempt,
      id: generateId(),
      answers: finalAnswers,
      timeTakenSeconds: timeTaken,
      completedAt: Date.now(),
      score: 0,
      accuracy: 0,
    };
    const { score, accuracy } = scoreQuiz(completedAttempt);
    completedAttempt.score = score;
    completedAttempt.accuracy = accuracy;

    saveQuizAttempt(completedAttempt);
    recordActivity(Math.ceil(timeTaken / 60));
    sessionStorage.setItem("nexus-quiz-result", JSON.stringify(completedAttempt));
    sessionStorage.removeItem("nexus-active-quiz");
    navigate({ to: "/dashboard/quiz/results" });
  }, [attempt, startTime, saveQuizAttempt, recordActivity, navigate]);

  if (!attempt || attempt.questions.length === 0) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="glass rounded-3xl p-12 text-center">
          <p className="text-muted-foreground">No active quiz. Please set one up first.</p>
          <button onClick={() => navigate({ to: "/dashboard/quiz" })} className="mt-4 rounded-full bg-neon-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground">
            Go to Quiz Setup
          </button>
        </div>
      </div>
    );
  }

  const question = attempt.questions[currentIndex]!;
  const total = attempt.questions.length;
  const progress = ((currentIndex + 1) / total) * 100;


  const handleAnswer = (optionIndex: number) => {
    if (picked !== null) return; // Already answered
    setPicked(optionIndex);
    setShowExplanation(true);
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex >= total - 1) {
      const newAnswers = [...answers];
      if (picked !== null) newAnswers[currentIndex] = picked;
      handleFinish(newAnswers);
    } else {
      setPicked(null);
      setShowExplanation(false);
      setCurrentIndex((i) => i + 1);
    }
  };

  const isCorrect = picked !== null && picked === question.correctIndex;

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Question <span className="font-bold text-foreground">{currentIndex + 1}</span> of <span className="font-bold text-foreground">{total}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className={`glass flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm ${timerSeconds < 60 ? "border-destructive/50 text-destructive" : ""}`}>
            <Clock className="size-4" />
            <span className="font-mono font-medium">{timerFormatted}</span>
          </div>
          <button
            onClick={() => handleFinish(answers)}
            className="glass flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Flag className="size-3.5" /> Finish
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-8 h-1.5 rounded-full bg-glass-border overflow-hidden">
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
          className="h-full rounded-full bg-neon-gradient"
        />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
        >
          <div className="glass rounded-3xl p-7 mb-5">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
              <span>{question.topicSlug.replace(/-/g, " ")}</span>
              <span>•</span>
              <span className="capitalize">{question.difficulty}</span>
            </div>
            <h2 className="font-display text-lg font-semibold leading-relaxed">{question.question}</h2>
          </div>

          {/* Options */}
          <div className="space-y-3 mb-5">
            {question.options.map((opt, i) => {
              const state =
                picked === null
                  ? "idle"
                  : i === question.correctIndex
                    ? "correct"
                    : i === picked
                      ? "wrong"
                      : "dimmed";

              return (
                <motion.button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  disabled={picked !== null}
                  whileHover={picked === null ? { scale: 1.01 } : {}}
                  whileTap={picked === null ? { scale: 0.99 } : {}}
                  className={`w-full text-left rounded-2xl border px-5 py-4 text-sm transition-all duration-200 ${
                    state === "correct"
                      ? "border-green-500/60 bg-green-500/15 text-green-300"
                      : state === "wrong"
                        ? "border-destructive/60 bg-destructive/10 text-destructive"
                        : state === "dimmed"
                          ? "border-glass-border opacity-40"
                          : "border-glass-border text-muted-foreground hover:border-primary/40 hover:text-foreground hover:bg-primary/5"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`shrink-0 grid size-6 place-items-center rounded-lg text-xs font-bold border ${
                      state === "correct"
                        ? "border-green-500/60 bg-green-500/20 text-green-300"
                        : state === "wrong"
                          ? "border-destructive/60 bg-destructive/20 text-destructive"
                          : "border-glass-border text-muted-foreground"
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="leading-relaxed">{opt}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-5"
              >
                <div className={`rounded-2xl border p-5 text-sm leading-relaxed ${
                  isCorrect
                    ? "border-green-500/30 bg-green-500/10 text-green-300"
                    : "border-destructive/30 bg-destructive/10"
                }`}>
                  <p className="font-semibold mb-2">{isCorrect ? "✓ Correct!" : "✗ Incorrect"}</p>
                  <p className="text-muted-foreground">{question.explanation}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Next button */}
          {picked !== null && (
            <motion.button
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleNext}
              id="quiz-next"
              className="w-full rounded-xl bg-neon-gradient py-3.5 text-sm font-medium text-primary-foreground flex items-center justify-center gap-2 shadow-[0_8px_24px_-8px_oklch(0.7_0.19_265)]"
            >
              {currentIndex >= total - 1 ? "Finish Quiz" : "Next Question"}
              <ChevronRight className="size-4" />
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
