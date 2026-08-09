import type { Category } from "@/data/topics";

// ─── Progress ────────────────────────────────────────────────────────────────

export type ProgressStatus = "not_started" | "in_progress" | "completed";

export interface TopicProgress {
  topicSlug: string;
  status: ProgressStatus;
  percentage: number;
  timeSpentMinutes: number;
  startedAt: number | null;
  completedAt: number | null;
  lastAccessedAt: number;
}

// ─── Quiz ─────────────────────────────────────────────────────────────────────

export type QuizDifficulty = "easy" | "medium" | "hard" | "expert";
export type QuizSize = 5 | 10 | 20 | 50;

export interface QuizQuestion {
  id: string;
  topicSlug: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: QuizDifficulty;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  topicSlugs: string[];
  difficulty: QuizDifficulty;
  questions: QuizQuestion[];
  answers: (number | null)[];
  score: number;
  accuracy: number;
  timeTakenSeconds: number;
  completedAt: number;
}

// ─── Streaks ──────────────────────────────────────────────────────────────────

export interface DayActivity {
  date: string; // ISO date string "YYYY-MM-DD"
  count: number; // minutes studied
}

export interface StreakData {
  userId: string;
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string | null;
  activityLog: DayActivity[];
  totalStudyMinutes: number;
}

// ─── Bookmarks ────────────────────────────────────────────────────────────────

export type BookmarkKind =
  | "topic"
  | "interview_question"
  | "paper"
  | "project"
  | "algorithm"
  | "resource";

export interface Bookmark {
  id: string;
  userId: string;
  kind: BookmarkKind;
  title: string;
  description?: string;
  url?: string;
  topicSlug?: string;
  createdAt: number;
}

// ─── Achievements ─────────────────────────────────────────────────────────────

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  unlockedAt: number | null;
  condition: "topics_5" | "topics_10" | "topics_25" | "streak_7" | "streak_30" | "quiz_100" | "first_login" | "all_categories" | "speed_runner" | "perfect_quiz";
}

// ─── Study History ────────────────────────────────────────────────────────────

export interface StudySession {
  id: string;
  userId: string;
  topicSlug: string;
  startedAt: number;
  endedAt: number;
  minutesStudied: number;
}

// ─── Notes ────────────────────────────────────────────────────────────────────

export interface Note {
  id: string;
  userId: string;
  topicSlug: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

// ─── Certificates ─────────────────────────────────────────────────────────────

export interface Certificate {
  id: string;
  userId: string;
  category: Category;
  issuedAt: number;
  completedTopics: string[];
}

// ─── Leaderboard ─────────────────────────────────────────────────────────────

export interface LeaderboardEntry {
  userId: string;
  username: string;
  fullName: string;
  avatarUrl: string | null;
  xp: number;
  currentStreak: number;
  topicsCompleted: number;
  rank: number;
}

// ─── User Stats ───────────────────────────────────────────────────────────────

export interface UserStats {
  xp: number;
  level: number;
  studyHoursTotal: number;
  topicsCompleted: number;
  topicsInProgress: number;
  topicsRemaining: number;
  quizAccuracy: number; // 0-100
  interviewReadinessScore: number; // 0-100
  currentStreak: number;
  longestStreak: number;
}
