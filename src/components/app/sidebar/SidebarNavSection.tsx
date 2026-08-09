import React from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Brain,
  Trophy,
  Flame,
  CheckSquare,
  FileText,
  Bookmark,
  Award,
  TrendingUp,
  User,
  Settings,
  LogOut,
} from "lucide-react";

interface NavItemConfig {
  to: string;
  icon: React.ReactNode;
  label: string;
  badge?: string | number | undefined;
  color?: string;
}

interface DashboardNavLinkProps {
  collapsed: boolean;
  onItemClick?: () => void;
}

export const DashboardNavLink = React.memo(function DashboardNavLink({
  collapsed,
  onItemClick,
}: DashboardNavLinkProps) {
  const location = useLocation();
  const currentPath = location.pathname;
  const isActive = currentPath === "/dashboard" || currentPath === "/dashboard/";

  return (
    <Link
      to="/dashboard"
      onClick={onItemClick}
      title={collapsed ? "Dashboard" : undefined}
      className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs transition-all duration-150 ${
        isActive
          ? "bg-primary/15 border border-primary/30 text-foreground font-semibold shadow-[0_0_12px_rgba(99,102,241,0.15)]"
          : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground border border-transparent"
      }`}
    >
      <span className={`shrink-0 transition-colors ${isActive ? "text-primary" : "text-sky-400 group-hover:text-foreground"}`}>
        <LayoutDashboard className="size-4" />
      </span>
      {!collapsed && <span className="truncate text-xs font-semibold tracking-wide">Dashboard</span>}
      {isActive && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-r bg-primary shadow-[0_0_8px_rgba(99,102,241,0.9)]" />
      )}
    </Link>
  );
});

interface SidebarNavSectionProps {
  collapsed: boolean;
  onItemClick?: () => void;
  onLogout: () => void;
  streakCount?: number;
  completedCount?: number;
  bookmarkCount?: number;
}

export const SidebarNavSection = React.memo(function SidebarNavSection({
  collapsed,
  onItemClick,
  onLogout,
  streakCount = 0,
  completedCount = 0,
  bookmarkCount = 0,
}: SidebarNavSectionProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  const NAV_ITEMS: NavItemConfig[] = [
    {
      to: "/dashboard/quiz",
      icon: <Brain className="size-4 text-purple-400" />,
      label: "Quiz",
    },
    {
      to: "/dashboard/achievements",
      icon: <Trophy className="size-4 text-amber-400" />,
      label: "Achievements",
    },
    {
      to: "/dashboard/streak",
      icon: <Flame className="size-4 text-orange-400" />,
      label: "Streak",
      badge: streakCount > 0 ? `${streakCount}d` : undefined,
    },
    {
      to: "/dashboard/completed",
      icon: <CheckSquare className="size-4 text-emerald-400" />,
      label: "Completed Topics",
      badge: completedCount > 0 ? completedCount : undefined,
    },
    {
      to: "/dashboard/notes",
      icon: <FileText className="size-4 text-cyan-400" />,
      label: "Notes",
    },
    {
      to: "/dashboard/bookmarks",
      icon: <Bookmark className="size-4 text-amber-400" />,
      label: "Bookmarks",
      badge: bookmarkCount > 0 ? bookmarkCount : undefined,
    },
    {
      to: "/dashboard/certificates",
      icon: <Award className="size-4 text-yellow-400" />,
      label: "Certificates",
    },
    {
      to: "/dashboard/progress",
      icon: <TrendingUp className="size-4 text-emerald-400" />,
      label: "Progress",
    },
    {
      to: "/dashboard/profile",
      icon: <User className="size-4 text-sky-400" />,
      label: "Profile",
    },
    {
      to: "/dashboard/settings",
      icon: <Settings className="size-4 text-slate-400" />,
      label: "Settings",
    },
  ];

  return (
    <div className="space-y-0.5">
      {!collapsed && (
        <div className="pt-2 pb-1 px-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
              Overview & Tools
            </span>
          </div>
        </div>
      )}
      {collapsed && <div className="my-1.5 border-t border-white/10" />}

      {NAV_ITEMS.map((item) => {
        const isActive = currentPath === item.to || (item.to !== "/dashboard" && currentPath.startsWith(item.to));
        return (
          <Link
            key={item.to}
            to={item.to as any}
            onClick={onItemClick}
            title={collapsed ? item.label : undefined}
            className={`group relative flex items-center gap-3 rounded-xl px-3 py-2 text-xs transition-all duration-150 ${
              isActive
                ? "bg-primary/15 border border-primary/30 text-foreground font-semibold shadow-[0_0_12px_rgba(99,102,241,0.15)]"
                : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground border border-transparent"
            }`}
          >
            <span className="shrink-0 transition-transform group-hover:scale-110">{item.icon}</span>

            {!collapsed && (
              <span className="truncate flex-1 text-xs font-medium">{item.label}</span>
            )}

            {!collapsed && item.badge !== undefined && (
              <span className="shrink-0 rounded-full bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
                {item.badge}
              </span>
            )}

            {isActive && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-r bg-primary shadow-[0_0_8px_rgba(99,102,241,0.9)]" />
            )}
          </Link>
        );
      })}

      <button
        onClick={onLogout}
        title={collapsed ? "Logout" : undefined}
        className="group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs text-muted-foreground hover:bg-rose-500/10 hover:text-rose-400 border border-transparent transition-all duration-150 mt-1"
      >
        <LogOut className="size-4 shrink-0 text-rose-400/80 group-hover:text-rose-400" />
        {!collapsed && <span className="truncate text-xs font-medium">Logout</span>}
      </button>
    </div>
  );
});
