import React from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles, ArrowRight } from "lucide-react";

interface AiEmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionText?: string;
  actionTo?: string;
}

export function AiEmptyState({
  icon,
  title,
  description,
  actionText = "Explore AI Topics",
  actionTo = "/dashboard/topics",
}: AiEmptyStateProps) {
  return (
    <div className="glass-card rounded-3xl p-10 md:p-14 text-center border border-white/10 relative overflow-hidden space-y-5">
      {/* Background Holographic Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)] pointer-events-none" />

      {/* Icon Graphic */}
      <div className="relative grid size-16 place-items-center rounded-3xl bg-neon-gradient text-white mx-auto shadow-[0_0_30px_rgba(59,130,246,0.4)]">
        {icon}
      </div>

      <div className="relative space-y-1.5 max-w-md mx-auto">
        <h3 className="text-xl font-bold font-display tracking-tight">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>

      {actionTo && (
        <div className="relative pt-2">
          <Link
            to={actionTo as any}
            className="neon-button inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold"
          >
            <Sparkles className="size-4" /> {actionText} <ArrowRight className="size-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
