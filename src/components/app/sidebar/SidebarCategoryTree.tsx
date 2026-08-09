import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Brain,
  Network,
  Zap,
  MessageSquare,
  Database,
  Bot,
  FlaskConical,
  Eye,
  MessageCircle,
  Activity,
  Sigma,
  Code,
  Folder,
} from "lucide-react";
import type { LearningCategory } from "@/data/learningCategories";
import { SidebarTopicItem } from "./SidebarTopicItem";
import { useUserDataStore } from "@/store/userDataStore";
import { useLocation } from "@tanstack/react-router";

const ICON_MAP: Record<string, React.ReactNode> = {
  Brain: <Brain className="size-4 shrink-0 text-cyan-400" />,
  Network: <Network className="size-4 shrink-0 text-indigo-400" />,
  Zap: <Zap className="size-4 shrink-0 text-amber-400" />,
  MessageSquare: <MessageSquare className="size-4 shrink-0 text-emerald-400" />,
  Database: <Database className="size-4 shrink-0 text-purple-400" />,
  Bot: <Bot className="size-4 shrink-0 text-rose-400" />,
  FlaskConical: <FlaskConical className="size-4 shrink-0 text-fuchsia-400" />,
  Eye: <Eye className="size-4 shrink-0 text-sky-400" />,
  MessageCircle: <MessageCircle className="size-4 shrink-0 text-teal-400" />,
  Activity: <Activity className="size-4 shrink-0 text-lime-400" />,
  Sigma: <Sigma className="size-4 shrink-0 text-blue-400" />,
  Code: <Code className="size-4 shrink-0 text-orange-400" />,
};

interface SidebarCategoryTreeProps {
  category: LearningCategory;
  collapsed: boolean;
  searchQuery: string;
  onTopicSelect?: (() => void) | undefined;
  defaultExpanded?: boolean;
}

export const SidebarCategoryTree = React.memo(function SidebarCategoryTree({
  category,
  collapsed,
  searchQuery,
  onTopicSelect,
  defaultExpanded = false,
}: SidebarCategoryTreeProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  const isAnyChildActive = category.topics.some(
    (t) => currentPath === `/topics/${t.slug}` || currentPath.startsWith(`/topics/${t.slug}/`)
  );

  const [isOpen, setIsOpen] = useState(defaultExpanded || isAnyChildActive);

  const filteredTopics = searchQuery.trim()
    ? category.topics.filter((t) =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase().trim())
      )
    : category.topics;

  useEffect(() => {
    if (searchQuery.trim().length > 0 && filteredTopics.length > 0) {
      setIsOpen(true);
    }
  }, [searchQuery, filteredTopics.length]);

  useEffect(() => {
    if (isAnyChildActive) {
      setIsOpen(true);
    }
  }, [isAnyChildActive]);

  const progressMap = useUserDataStore((s) => s.progressMap);
  const completedCount = category.topics.filter((t) => {
    const prog = progressMap[t.slug];
    return prog?.status === "completed" || (prog?.percentage ?? 0) === 100;
  }).length;

  const totalTopics = category.topics.length;

  if (searchQuery.trim() && filteredTopics.length === 0) {
    return null;
  }

  const categoryIcon = ICON_MAP[category.iconName] || <Folder className="size-4 shrink-0 text-primary" />;

  if (collapsed) {
    return (
      <div className="py-1">
        <button
          onClick={() => setIsOpen((o) => !o)}
          title={`${category.name} (${completedCount}/${totalTopics} completed)`}
          className="group relative flex w-full items-center justify-center rounded-xl p-2.5 text-muted-foreground hover:bg-glass hover:text-foreground transition-colors"
        >
          {categoryIcon}
          {completedCount > 0 && (
            <span className="absolute right-1 top-1 size-1.5 rounded-full bg-emerald-400" />
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="py-0.5">
      <button
        onClick={() => setIsOpen((o) => !o)}
        className={`group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold tracking-tight transition-all duration-200 ${
          isAnyChildActive
            ? "text-foreground bg-white/[0.04]"
            : "text-muted-foreground hover:bg-white/[0.02] hover:text-foreground"
        }`}
      >
        <motion.span
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-muted-foreground/60 group-hover:text-foreground"
        >
          <ChevronRight className="size-3.5" />
        </motion.span>

        {categoryIcon}

        <span className="truncate flex-1 text-left text-xs font-medium tracking-wide">
          {category.name}
        </span>

        <span className="shrink-0 font-mono text-[10px] text-muted-foreground/60 group-hover:text-muted-foreground transition-colors">
          {completedCount > 0 ? (
            <span className="text-emerald-400 font-medium">{completedCount}/{totalTopics}</span>
          ) : (
            <span>{totalTopics}</span>
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="ml-4 mt-0.5 space-y-0.5 border-l border-white/10 pl-2">
              {filteredTopics.map((topic) => (
                <SidebarTopicItem
                  key={topic.id}
                  topic={topic}
                  collapsed={false}
                  onSelect={onTopicSelect}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
