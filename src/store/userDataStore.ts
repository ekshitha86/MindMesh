import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  TopicProgress,
  QuizAttempt,
  StreakData,
  Bookmark,
  Achievement,
  StudySession,
  Note,
  Certificate,
  LeaderboardEntry,
  UserStats,
  DayActivity,
} from "@/types/platform";
import { generateId, today, daysBetween } from "@/lib/auth-utils";

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: "first_login", title: "First Steps", description: "Logged in for the first time", icon: "🚀", xpReward: 50, unlockedAt: null, condition: "first_login" },
  { id: "topics_5", title: "Knowledge Seeker", description: "Complete 5 topics", icon: "📚", xpReward: 100, unlockedAt: null, condition: "topics_5" },
  { id: "topics_10", title: "Learning Machine", description: "Complete 10 topics", icon: "🤖", xpReward: 200, unlockedAt: null, condition: "topics_10" },
  { id: "topics_25", title: "AI Expert", description: "Complete 25 topics", icon: "🧠", xpReward: 500, unlockedAt: null, condition: "topics_25" },
  { id: "streak_7", title: "Week Warrior", description: "Maintain a 7-day streak", icon: "🔥", xpReward: 150, unlockedAt: null, condition: "streak_7" },
  { id: "streak_30", title: "Dedicated Learner", description: "Maintain a 30-day streak", icon: "⚡", xpReward: 400, unlockedAt: null, condition: "streak_30" },
  { id: "quiz_100", title: "Quiz Master", description: "Score 100% on a quiz", icon: "🎯", xpReward: 200, unlockedAt: null, condition: "quiz_100" },
  { id: "perfect_quiz", title: "Perfect Score", description: "Get all answers right", icon: "✨", xpReward: 300, unlockedAt: null, condition: "perfect_quiz" },
  { id: "speed_runner", title: "Speed Runner", description: "Complete a quiz in under 2 minutes", icon: "⚡", xpReward: 150, unlockedAt: null, condition: "speed_runner" },
  { id: "all_categories", title: "Renaissance AI", description: "Study topics from all categories", icon: "🌐", xpReward: 500, unlockedAt: null, condition: "all_categories" },
];

interface UserDataStore {
  progressMap: Record<string, TopicProgress>;
  quizHistory: QuizAttempt[];
  streakData: StreakData;
  bookmarks: Bookmark[];
  achievements: Achievement[];
  studyHistory: StudySession[];
  notes: Record<string, Note>;
  certificates: Certificate[];
  xp: number;

  updateProgress: (slug: string, update: Partial<TopicProgress>) => void;
  markTopicComplete: (slug: string) => void;
  recordStudyTime: (slug: string, minutes: number) => void;
  saveQuizAttempt: (attempt: QuizAttempt) => void;
  recordActivity: (minutesStudied?: number) => void;
  markDayStudied: (dateStr: string) => void;
  addBookmark: (bm: Omit<Bookmark, "id" | "userId" | "createdAt">) => void;
  removeBookmark: (id: string) => void;
  isBookmarked: (topicSlug: string) => boolean;
  saveNote: (topicSlug: string, content: string) => void;
  getNote: (topicSlug: string) => Note | null;
  unlockAchievement: (id: string) => void;
  checkAndUnlockAchievements: () => void;
  getStats: () => UserStats;
  getLeaderboardEntry: (userId: string, username: string, fullName: string, avatarUrl: string | null) => LeaderboardEntry;
  getActivityLog: () => DayActivity[];
  resetUserData: (userId: string) => void;
  initForUser: (userId: string) => void;
}

const DEFAULT_STREAK = (userId: string): StreakData => ({
  userId: userId || "usr_ekshitha",
  currentStreak: 1,
  longestStreak: 1,
  lastActivityDate: today(),
  activityLog: [{ date: today(), count: 1 }],
  totalStudyMinutes: 30,
});

export const useUserDataStore = create<UserDataStore>()(
  persist(
    (set, get) => ({
      progressMap: {},
      quizHistory: [],
      streakData: DEFAULT_STREAK("usr_ekshitha"),
      bookmarks: [],
      achievements: DEFAULT_ACHIEVEMENTS,
      studyHistory: [],
      notes: {},
      certificates: [],
      xp: 150,

      initForUser: (userId) => {
        const state = get();
        if (!state.streakData?.userId || state.streakData.userId !== userId) {
          set({ streakData: DEFAULT_STREAK(userId), achievements: DEFAULT_ACHIEVEMENTS });
        }
      },

      updateProgress: (slug, update) => {
        const existing = get().progressMap[slug] ?? {
          topicSlug: slug,
          status: "not_started",
          percentage: 0,
          timeSpentMinutes: 0,
          startedAt: null,
          completedAt: null,
          lastAccessedAt: Date.now(),
        };
        const updated = { ...existing, ...update, lastAccessedAt: Date.now() };
        set((state) => ({
          progressMap: { ...state.progressMap, [slug]: updated },
        }));
        get().checkAndUnlockAchievements();
      },

      markTopicComplete: (slug) => {
        const existing = get().progressMap[slug];
        const isAlreadyComplete = existing?.status === "completed";
        get().updateProgress(slug, {
          status: "completed",
          percentage: 100,
          completedAt: Date.now(),
        });
        if (!isAlreadyComplete) {
          set((state) => ({ xp: state.xp + 50 }));
          get().recordActivity(15);
        }
      },

      recordStudyTime: (slug, minutes) => {
        const existing = get().progressMap[slug];
        const prevMin = existing?.timeSpentMinutes ?? 0;
        get().updateProgress(slug, {
          timeSpentMinutes: prevMin + minutes,
          status: existing?.status === "completed" ? "completed" : "in_progress",
        });
        set((state) => ({ xp: state.xp + minutes * 2 }));
        get().recordActivity(minutes);
      },

      saveQuizAttempt: (attempt) => {
        set((state) => ({
          quizHistory: [attempt, ...(state.quizHistory || [])],
          xp: state.xp + Math.round(attempt.accuracy),
        }));
        get().recordActivity(10);
        get().checkAndUnlockAchievements();
      },

      recordActivity: (minutesStudied = 5) => {
        const state = get();
        const streak = state.streakData || DEFAULT_STREAK("usr_ekshitha");
        const t = today();
        const last = streak.lastActivityDate;

        let current = streak.currentStreak;
        let longest = streak.longestStreak;

        if (!last) {
          current = 1;
        } else {
          const diff = daysBetween(last, t);
          if (diff === 1) {
            current += 1;
          } else if (diff > 1) {
            current = 1;
          }
        }
        if (current > longest) longest = current;

        const log = [...(streak.activityLog || [])];
        const existingEntry = log.find((e) => e.date === t);
        if (existingEntry) {
          existingEntry.count += 1;
        } else {
          log.push({ date: t, count: 1 });
        }

        set({
          streakData: {
            userId: streak.userId || "usr_ekshitha",
            currentStreak: current,
            longestStreak: longest,
            lastActivityDate: t,
            activityLog: log,
            totalStudyMinutes: (streak.totalStudyMinutes || 0) + minutesStudied,
          },
        });

        get().checkAndUnlockAchievements();
      },

      markDayStudied: (dateStr) => {
        const state = get();
        const streak = state.streakData || DEFAULT_STREAK("usr_ekshitha");
        const log = [...(streak.activityLog || [])];
        const idx = log.findIndex((e) => e.date === dateStr);
        if (idx !== -1 && log[idx]) {
          log[idx].count += 1;
        } else {
          log.push({ date: dateStr, count: 1 });
        }
        set({
          streakData: {
            ...streak,
            activityLog: log,
            totalStudyMinutes: (streak.totalStudyMinutes || 0) + 15,
          },
        });
      },

      addBookmark: (bm) => {
        const newBm: Bookmark = {
          ...bm,
          id: generateId("bm_"),
          userId: "usr_ekshitha",
          createdAt: Date.now(),
        };
        set((state) => ({ bookmarks: [newBm, ...(state.bookmarks || [])] }));
      },

      removeBookmark: (id) => {
        set((state) => ({
          bookmarks: (state.bookmarks || []).filter((b) => b.id !== id),
        }));
      },

      isBookmarked: (topicSlug) => {
        return (get().bookmarks || []).some((b) => b.topicSlug === topicSlug);
      },

      saveNote: (topicSlug, content) => {
        const existing = get().notes?.[topicSlug];
        const note: Note = {
          id: existing?.id ?? generateId("note_"),
          userId: "usr_ekshitha",
          topicSlug,
          content,
          createdAt: existing?.createdAt ?? Date.now(),
          updatedAt: Date.now(),
        };
        set((state) => ({
          notes: { ...(state.notes || {}), [topicSlug]: note },
        }));
      },

      getNote: (topicSlug) => {
        return get().notes?.[topicSlug] ?? null;
      },

      unlockAchievement: (id) => {
        set((state) => ({
          achievements: (state.achievements || DEFAULT_ACHIEVEMENTS).map((a) =>
            a.id === id && !a.unlockedAt ? { ...a, unlockedAt: Date.now() } : a
          ),
        }));
      },

      checkAndUnlockAchievements: () => {
        const state = get();
        const progValues = Object.values(state.progressMap || {});
        const completedCount = progValues.filter((p) => p.status === "completed").length;
        const streakDays = state.streakData?.currentStreak ?? 0;
        const quizHistory = state.quizHistory || [];
        const hasPerfect = quizHistory.some((q) => q.accuracy === 100);
        const hasSpeedRun = quizHistory.some((q) => q.timeTakenSeconds < 120);

        const checks: [string, boolean][] = [
          ["topics_5", completedCount >= 5],
          ["topics_10", completedCount >= 10],
          ["topics_25", completedCount >= 25],
          ["streak_7", streakDays >= 7],
          ["streak_30", streakDays >= 30],
          ["quiz_100", hasPerfect],
          ["perfect_quiz", hasPerfect],
          ["speed_runner", hasSpeedRun],
        ];

        for (const [id, condition] of checks) {
          const achievement = (state.achievements || DEFAULT_ACHIEVEMENTS).find((a) => a.id === id);
          if (condition && achievement && !achievement.unlockedAt) {
            get().unlockAchievement(id);
          }
        }
      },

      getStats: () => {
        const state = get();
        const progValues = Object.values(state.progressMap || {});
        const completed = progValues.filter((p) => p.status === "completed").length;
        const inProgress = progValues.filter((p) => p.status === "in_progress").length;
        const totalTopics = 35;
        const quizAttempts = state.quizHistory || [];
        const avgAccuracy = quizAttempts.length
          ? quizAttempts.reduce((s, a) => s + (a.accuracy || 0), 0) / quizAttempts.length
          : 0;

        const xp = state.xp || 150;
        const level = Math.floor(xp / 500) + 1;
        const streakData = state.streakData || DEFAULT_STREAK("usr_ekshitha");
        const studyMinutes = streakData.totalStudyMinutes || 0;

        return {
          xp,
          level,
          studyHoursTotal: Math.round(studyMinutes / 60),
          topicsCompleted: completed,
          topicsInProgress: inProgress,
          topicsRemaining: Math.max(0, totalTopics - completed - inProgress),
          quizAccuracy: Math.round(avgAccuracy),
          interviewReadinessScore: Math.min(100, Math.round(completed * 2.5 + avgAccuracy * 0.25)),
          currentStreak: streakData.currentStreak || 1,
          longestStreak: streakData.longestStreak || 1,
        };
      },

      getLeaderboardEntry: (userId, username, fullName, avatarUrl) => {
        const stats = get().getStats();
        return {
          userId,
          username,
          fullName,
          avatarUrl,
          xp: stats.xp,
          currentStreak: stats.currentStreak,
          topicsCompleted: stats.topicsCompleted,
          rank: 1,
        };
      },

      getActivityLog: () => {
        return get().streakData?.activityLog ?? [];
      },

      resetUserData: (userId) => {
        set({
          progressMap: {},
          quizHistory: [],
          streakData: DEFAULT_STREAK(userId),
          bookmarks: [],
          achievements: DEFAULT_ACHIEVEMENTS,
          studyHistory: [],
          notes: {},
          certificates: [],
          xp: 150,
        });
      },
    }),
    {
      name: "nexus-user-data",
    }
  )
);
