import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useAuthStore } from "@/store/authStore";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/topics", label: "Topics" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-glass-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-[var(--shadow-card)] transition-transform group-hover:scale-105">
              N
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              AI <span className="text-gradient">Nexus</span>
            </span>
          </Link>

          {/* Center nav */}
          <nav className="hidden sm:flex items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                activeProps={{ className: "text-foreground bg-muted rounded-full px-4 py-2 text-sm font-medium" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <Link
              to="/dashboard"
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 hover:shadow-[var(--shadow-glow)]"
            >
              Go to Mission Control →
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-24 border-t border-glass-border py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-lg bg-primary text-[10px] font-bold text-primary-foreground">N</span>
            <span className="font-display font-semibold">AI Nexus</span>
          </div>
          <p>Interactive AI &amp; ML learning for interview-grade depth.</p>
          <p className="text-xs opacity-60">© 2026 AI Nexus</p>
        </div>
      </footer>
    </div>
  );
}