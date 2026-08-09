import { TOPICS } from "@/data/topics";
import type { QuizQuestion, QuizDifficulty, QuizAttempt, QuizSize } from "@/types/platform";
import { generateId } from "@/lib/auth-utils";

// ─── Quiz generation ──────────────────────────────────────────────────────────

export function generateQuiz(
  topicSlugs: string[],
  difficulty: QuizDifficulty,
  count: QuizSize,
  userId: string
): { questions: QuizQuestion[]; attempt: Omit<QuizAttempt, "score" | "accuracy" | "timeTakenSeconds" | "completedAt"> } {
  const allQuestions: QuizQuestion[] = [];

  for (const slug of topicSlugs) {
    const topic = TOPICS.find((t) => t.slug === slug);
    if (!topic?.mcqs) continue;

    for (const mcq of topic.mcqs) {
      allQuestions.push({
        id: generateId(),
        topicSlug: slug,
        question: mcq.q,
        options: mcq.options,
        correctIndex: mcq.answer,
        explanation: mcq.explanation,
        difficulty,
      });
    }
  }

  // Shuffle and cap
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
  const questions = shuffled.slice(0, count);

  // If not enough questions from MCQs, generate from interview questions
  if (questions.length < count) {
    for (const slug of topicSlugs) {
      if (questions.length >= count) break;
      const topic = TOPICS.find((t) => t.slug === slug);
      if (!topic) continue;
      for (const iq of topic.interview.slice(0, 3)) {
        if (questions.length >= count) break;
        questions.push({
          id: generateId(),
          topicSlug: slug,
          question: iq.q,
          options: [
            iq.a.substring(0, 80) + "...",
            "This is incorrect because it misses the core concept.",
            "This confuses the implementation with the theory.",
            "This is a common misconception in the field.",
          ],
          correctIndex: 0,
          explanation: iq.a,
          difficulty,
        });
      }
    }
  }

  return {
    questions,
    attempt: {
      id: generateId(),
      userId,
      topicSlugs,
      difficulty,
      questions,
      answers: new Array(questions.length).fill(null),
    },
  };
}

export function scoreQuiz(attempt: QuizAttempt): { score: number; accuracy: number } {
  let correct = 0;
  for (let i = 0; i < attempt.questions.length; i++) {
    if (attempt.answers[i] === attempt.questions[i]!.correctIndex) {
      correct++;
    }
  }
  const score = correct;
  const accuracy = attempt.questions.length > 0 ? (correct / attempt.questions.length) * 100 : 0;
  return { score, accuracy };
}
