import React, { useState, useMemo, useCallback } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  FolderTree,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useUserDataStore } from "@/store/userDataStore";
import { LEARNING_CATEGORIES, TOTAL_TREE_TOPICS_COUNT } from "@/data/learningCategories";
import { SidebarSearch } from "./sidebar/SidebarSearch";
import { SidebarQuickAccess } from "./sidebar/SidebarQuickAccess";
import { SidebarCategoryTree } from "./sidebar/SidebarCategoryTree";
import { DashboardNavLink, SidebarNavSection } from "./sidebar/SidebarNavSection";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const navigate = useNavigate();
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const user = useAuthStore((s) => s.user);

  // Selectors from userDataStore
  const xp = useUserDataStore((s) => s.xp);
  const streakCount = useUserDataStore((s) => s.streakData.currentStreak);
  const progressMap = useUserDataStore((s) => s.progressMap);
  const bookmarks = useUserDataStore((s) => s.bookmarks);

  const completedCount = useMemo(() => {
    return Object.values(progressMap).filter((p) => p.status === "completed" || p.percentage === 100).length;
  }, [progressMap]);

  const level = Math.floor(xp / 500) + 1;
  const levelProgress = Math.min(100, (xp % 500) / 5);

  // Search filter query
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = useCallback(() => {
    clearAuth();
    navigate({ to: "/auth/login" });
  }, [clearAuth, navigate]);

  // Compute total matching topics count across all categories when searching
  const matchingTopicsCount = useMemo(() => {
    if (!searchQuery.trim()) return undefined;
    const query = searchQuery.toLowerCase().trim();
    let count = 0;
    LEARNING_CATEGORIES.forEach((cat) => {
      cat.topics.forEach((t) => {
        if (t.title.toLowerCase().includes(query)) {
          count++;
        }
      });
    });
    return count;
  }, [searchQuery]);

  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 280 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex h-full flex-col overflow-hidden border-r border-white/10 bg-[#090d16] text-foreground select-none"
    >
      {/* VS Code Collapse/Expand Toggle Button */}
      <button
        onClick={onToggle}
        id="sidebar-toggle"
        className="absolute -right-3 top-5 z-20 grid size-6 place-items-center rounded-full border border-white/10 bg-[#121827] text-muted-foreground shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all hover:border-primary/50 hover:text-foreground hover:scale-110"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <ChevronRight className="size-3.5" />
        ) : (
          <ChevronLeft className="size-3.5" />
        )}
      </button>

      {/* Header / Logo */}
      <div className="flex h-16 items-center border-b border-white/10 px-3.5 shrink-0">
        <Link to="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
          <div className="grid size-8 shrink-0 place-items-center rounded-xl bg-neon-gradient text-sm font-bold text-primary-foreground shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            N
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                className="flex flex-col whitespace-nowrap"
              >
                <span className="font-display text-base font-bold tracking-tight">
                  AI <span className="text-gradient">Nexus</span>
                </span>
                <span className="text-[10px] text-muted-foreground/70 font-mono tracking-widest uppercase">
                  Academy v2.0
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Level & XP Progress Bar (when expanded) */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-white/10 px-3.5 py-2.5 bg-white/[0.01] shrink-0"
          >
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5 font-mono">
              <span className="flex items-center gap-1 font-semibold text-foreground">
                <Sparkles className="size-3 text-amber-400" /> Lvl {level}
              </span>
              <span className="text-[11px] text-primary">{xp} XP</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden p-0.5">
              <div
                className="h-full rounded-full bg-neon-gradient transition-all duration-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]"
                style={{ width: `${levelProgress}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VS Code Explorer Search Filter */}
      <SidebarSearch
        query={searchQuery}
        onChange={setSearchQuery}
        matchCount={matchingTopicsCount}
        collapsed={collapsed}
      />

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-2 space-y-3 custom-scrollbar">
        {/* 🏠 DASHBOARD ON TOP ABOVE LEARNING */}
        <div className="px-0.5">
          <DashboardNavLink collapsed={collapsed} />
        </div>

        {/* Recently Viewed & Bookmarked Sections */}
        <SidebarQuickAccess collapsed={collapsed} />

        {/* 📚 Learning Section Header & Category Tree */}
        <div>
          {!collapsed && (
            <div className="flex items-center justify-between px-2.5 py-1 mb-0.5">
              <div className="flex items-center gap-1.5">
                <BookOpen className="size-3.5 text-primary shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Learning
                </span>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground/60 bg-white/5 px-1.5 py-0.5 rounded border border-white/5">
                {TOTAL_TREE_TOPICS_COUNT} topics
              </span>
            </div>
          )}
          {collapsed && (
            <div className="flex justify-center py-2">
              <FolderTree className="size-4 text-primary" />
            </div>
          )}

          {/* Expandable Category Tree List */}
          <div className="space-y-0.5">
            {LEARNING_CATEGORIES.map((cat, idx) => (
              <SidebarCategoryTree
                key={cat.id}
                category={cat}
                collapsed={collapsed}
                searchQuery={searchQuery}
                defaultExpanded={idx === 0 || searchQuery.length > 0}
              />
            ))}
          </div>
        </div>

        {/* Horizontal Divider */}
        <div className="border-t border-white/10 my-2" />

        {/* Main Dashboard Nav Section (Quiz, Streak, Notes, Bookmarks, Certificates, Progress, Profile, Settings, Logout) */}
        <SidebarNavSection
          collapsed={collapsed}
          onLogout={handleLogout}
          streakCount={streakCount}
          completedCount={completedCount}
          bookmarkCount={bookmarks.length}
        />
      </div>

      {/* User Profile Footer */}
      <div className="border-t border-white/10 p-2.5 bg-white/[0.01] shrink-0">
        <AnimatePresence>
          {!collapsed && user && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.03] border border-white/10 p-2">
                <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-neon-gradient text-xs font-bold text-primary-foreground shadow-[0_0_10px_rgba(99,102,241,0.4)]">
                  {user.fullName ? user.fullName.charAt(0).toUpperCase() : "U"}
                </div>
                <div className="overflow-hidden flex-1">
                  <p className="truncate text-xs font-semibold">{user.fullName}</p>
                  <p className="truncate text-[10px] text-muted-foreground">@{user.username}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
