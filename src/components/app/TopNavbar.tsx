import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, Settings, LogOut, User, Flame, Search, Menu } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useUserDataStore } from "@/store/userDataStore";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TopNavbarProps {
  onMobileMenuToggle: () => void;
}

export function TopNavbar({ onMobileMenuToggle }: TopNavbarProps) {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const streak = useUserDataStore((s) => s.streakData.currentStreak);
  const xp = useUserDataStore((s) => s.xp);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    clearAuth();
    navigate({ to: "/auth/login" });
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center border-b border-glass-border bg-background/90 backdrop-blur-md px-4 gap-4">
      {/* Mobile menu */}
      <button
        onClick={onMobileMenuToggle}
        className="lg:hidden rounded-xl p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        aria-label="Toggle menu"
      >
        <Menu className="size-5" />
      </button>

      {/* Search bar */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search topics…"
            className="glass w-full rounded-xl py-2 pl-9 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50 transition-colors"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-2.5">
        {/* Streak badge */}
        <div className="glass hidden sm:flex items-center gap-1.5 rounded-xl px-3 py-1.5">
          <Flame className={`size-4 ${streak > 0 ? "text-orange-400" : "text-muted-foreground"}`} />
          <span className="text-sm font-semibold">{streak}</span>
          <span className="text-xs text-muted-foreground hidden md:block">day streak</span>
        </div>

        {/* XP badge */}
        <div className="glass hidden md:flex items-center gap-1.5 rounded-xl px-3 py-1.5">
          <span className="text-xs font-bold text-primary">{xp}</span>
          <span className="text-xs text-muted-foreground">XP</span>
        </div>

        {/* Notifications */}
        <button
          className="glass relative rounded-xl p-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
          <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-primary" />
        </button>

        {/* Avatar dropdown */}
        <div className="relative">
          <button
            id="nav-avatar"
            onClick={() => setDropdownOpen((o) => !o)}
            className="glass flex items-center gap-2 rounded-xl px-2 py-1.5 transition-colors hover:border-primary/30"
          >
            <div className="grid size-7 place-items-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
              {user?.fullName?.charAt(0)?.toUpperCase() ?? "U"}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold leading-none">{user?.fullName?.split(" ")[0]}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">@{user?.username}</p>
            </div>
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 z-50 w-52 glass rounded-2xl border border-glass-border p-1.5 shadow-[var(--shadow-soft)]"
                >
                  <div className="px-3 py-2.5 border-b border-glass-border mb-1.5">
                    <p className="text-sm font-semibold">{user?.fullName}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{user?.email}</p>
                  </div>

                  <Link
                    to="/dashboard/settings"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <User className="size-4" /> Profile
                  </Link>
                  <Link
                    to="/dashboard/settings"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <Settings className="size-4" /> Settings
                  </Link>

                  <div className="border-t border-glass-border mt-1.5 pt-1.5">
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                    >
                      <LogOut className="size-4" /> Sign out
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
