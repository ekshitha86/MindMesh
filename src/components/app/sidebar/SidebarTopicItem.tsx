import React from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Check } from "lucide-react";
import type { SubTopic } from "@/data/learningCategories";
import { useUserDataStore } from "@/store/userDataStore";

interface SidebarTopicItemProps {
  topic: SubTopic;
  collapsed: boolean;
  onSelect?: (() => void) | undefined;
}

export const SidebarTopicItem = React.memo(function SidebarTopicItem({
  topic,
  collapsed,
  onSelect,
}: SidebarTopicItemProps) {
  const location = useLocation();
  const currentPath = location.pathname;
  const targetPath = `/topics/${topic.slug}`;
  const isActive = currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);

  // Progress selector
  const progressMap = useUserDataStore((s) => s.progressMap);
  const topicProgress = progressMap[topic.slug];

  let percentage = 0;
  let isCompleted = false;

  if (topicProgress) {
    percentage = topicProgress.percentage ?? (topicProgress.status === "completed" ? 100 : 0);
    isCompleted = topicProgress.status === "completed" || percentage === 100;
  }

  if (collapsed) {
    return (
      <Link
        to={targetPath as any}
        onClick={onSelect}
        title={`${topic.title} (${isCompleted ? "100%" : `${percentage}%`})`}
        className={`group relative flex items-center justify-center rounded-lg p-2 text-xs transition-colors ${
          isActive
            ? "bg-primary/20 text-primary font-medium"
            : "text-muted-foreground hover:bg-glass hover:text-foreground"
        }`}
      >
        <span
          className={`size-1.5 rounded-full ${
            isCompleted
              ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
              : percentage > 0
              ? "bg-amber-400"
              : "bg-muted-foreground/40 group-hover:bg-foreground"
          }`}
        />
        {isActive && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-r bg-primary shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
        )}
      </Link>
    );
  }

  return (
    <Link
      to={targetPath as any}
      onClick={onSelect}
      className={`group relative flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-all duration-150 ${
        isActive
          ? "bg-primary/15 border border-primary/30 text-foreground font-semibold shadow-[0_0_12px_rgba(99,102,241,0.15)]"
          : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground border border-transparent"
      }`}
    >
      {/* Active bar */}
      {isActive && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-r bg-primary shadow-[0_0_8px_rgba(99,102,241,0.9)]" />
      )}

      {/* Bullet / Status Indicator */}
      <span className="shrink-0 flex items-center justify-center">
        {isCompleted ? (
          <span className="flex size-3.5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <Check className="size-2.5 stroke-[3]" />
          </span>
        ) : (
          <span
            className={`size-1.5 rounded-full transition-all ${
              percentage > 0
                ? "bg-amber-400/90 shadow-[0_0_6px_rgba(251,191,36,0.6)]"
                : "bg-muted-foreground/30 group-hover:bg-muted-foreground/70"
            }`}
          />
        )}
      </span>

      {/* Title */}
      <span className="truncate flex-1 text-[13px] tracking-tight">{topic.title}</span>

      {/* Progress badge beside topic */}
      <span className="shrink-0 ml-auto">
        {isCompleted ? (
          <span className="inline-flex items-center rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20 font-mono">
            100%
          </span>
        ) : percentage > 0 ? (
          <span className="inline-flex items-center rounded-md bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-400 border border-amber-500/20 font-mono">
            {percentage}%
          </span>
        ) : (
          <span className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-normal text-muted-foreground/50 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
            0%
          </span>
        )}
      </span>
    </Link>
  );
});
