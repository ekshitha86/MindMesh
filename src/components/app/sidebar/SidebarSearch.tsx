import React, { useRef } from "react";
import { Search, X } from "lucide-react";

interface SidebarSearchProps {
  query: string;
  onChange: (value: string) => void;
  matchCount?: number | undefined;
  collapsed: boolean;
}

export const SidebarSearch = React.memo(function SidebarSearch({
  query,
  onChange,
  matchCount,
  collapsed,
}: SidebarSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  if (collapsed) {
    return null;
  }

  return (
    <div className="px-3 py-2">
      <div className="group relative flex items-center rounded-xl bg-white/[0.03] border border-white/10 px-3 py-1.5 transition-all focus-within:border-primary/50 focus-within:bg-white/[0.05] focus-within:shadow-[0_0_12px_rgba(99,102,241,0.2)]">
        <Search className="size-3.5 shrink-0 text-muted-foreground transition-colors group-focus-within:text-primary" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Filter topics..."
          className="w-full bg-transparent pl-2.5 pr-6 text-xs text-foreground outline-none placeholder:text-muted-foreground/60"
        />

        {query ? (
          <button
            onClick={() => onChange("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5 rounded-full hover:bg-white/10"
            aria-label="Clear filter"
          >
            <X className="size-3" />
          </button>
        ) : (
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 hidden sm:inline-flex select-none items-center rounded border border-white/10 bg-white/5 px-1.5 font-mono text-[9px] font-medium text-muted-foreground/60">
            /
          </kbd>
        )}
      </div>

      {query.trim().length > 0 && typeof matchCount === "number" && (
        <div className="mt-1 px-1 flex items-center justify-between text-[10px] text-muted-foreground">
          <span>{matchCount} match{matchCount === 1 ? "" : "es"} found</span>
          {matchCount === 0 && <span className="text-amber-400">Try searching "RAG" or "CNN"</span>}
        </div>
      )}
    </div>
  );
});
