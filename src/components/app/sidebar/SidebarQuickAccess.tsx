import React, { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Bookmark, ChevronRight, X } from "lucide-react";
import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";
import { useUserDataStore } from "@/store/userDataStore";
import { TOPIC_SLUG_TITLE_MAP } from "@/data/learningCategories";

interface SidebarQuickAccessProps {
  collapsed: boolean;
  onTopicSelect?: (() => void) | undefined;
}

export const SidebarQuickAccess = React.memo(function SidebarQuickAccess({
  collapsed,
  onTopicSelect,
}: SidebarQuickAccessProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  const [recentOpen, setRecentOpen] = useState(true);
  const [bookmarkOpen, setBookmarkOpen] = useState(true);

  const recentItems = useRecentlyViewedStore((s) => s.recentItems);
  const bookmarks = useUserDataStore((s) => s.bookmarks);
  const removeBookmark = useUserDataStore((s) => s.removeBookmark);

  if (collapsed) {
    return null;
  }

  if (recentItems.length === 0 && bookmarks.length === 0) {
    return null;
  }

  return (
    <div className="space-y-1.5 py-1">
      {/* Recently Viewed Section */}
      {recentItems.length > 0 && (
        <div className="py-0.5">
          <button
            onClick={() => setRecentOpen((o) => !o)}
            className="group flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-semibold tracking-tight text-muted-foreground hover:text-foreground transition-colors"
          >
            <motion.span animate={{ rotate: recentOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronRight className="size-3.5 text-muted-foreground/60" />
            </motion.span>
            <Clock className="size-3.5 text-sky-400 shrink-0" />
            <span className="truncate flex-1 text-left text-[11px] uppercase tracking-wider font-semibold">
              Recently Viewed
            </span>
            <span className="font-mono text-[10px] text-muted-foreground/60">{recentItems.length}</span>
          </button>

          <AnimatePresence initial={false}>
            {recentOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="ml-4 mt-0.5 space-y-0.5 border-l border-white/10 pl-2">
                  {recentItems.map((item) => {
                    const targetPath = `/topics/${item.slug}`;
                    const isActive = currentPath === targetPath;
                    return (
                      <Link
                        key={item.slug}
                        to={targetPath as any}
                        onClick={onTopicSelect}
                        className={`group relative flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-all ${
                          isActive
                            ? "bg-primary/15 text-foreground font-semibold border border-primary/30"
                            : "text-muted-foreground hover:bg-white/[0.03] hover:text-foreground border border-transparent"
                        }`}
                      >
                        <span className="truncate text-[12px]">{item.title}</span>
                        <span className="text-[9px] text-muted-foreground/50 font-mono shrink-0 ml-1">recent</span>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Bookmarked Section */}
      {bookmarks.length > 0 && (
        <div className="py-0.5">
          <button
            onClick={() => setBookmarkOpen((o) => !o)}
            className="group flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-semibold tracking-tight text-muted-foreground hover:text-foreground transition-colors"
          >
            <motion.span animate={{ rotate: bookmarkOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronRight className="size-3.5 text-muted-foreground/60" />
            </motion.span>
            <Bookmark className="size-3.5 text-amber-400 shrink-0" />
            <span className="truncate flex-1 text-left text-[11px] uppercase tracking-wider font-semibold">
              Bookmarked
            </span>
            <span className="font-mono text-[10px] text-amber-400/90 font-medium">{bookmarks.length}</span>
          </button>

          <AnimatePresence initial={false}>
            {bookmarkOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="ml-4 mt-0.5 space-y-0.5 border-l border-white/10 pl-2">
                  {bookmarks.slice(0, 5).map((bm) => {
                    const targetPath = `/topics/${bm.topicSlug}`;
                    const isActive = currentPath === targetPath;
                    const title = bm.title || (TOPIC_SLUG_TITLE_MAP[bm.topicSlug ?? ""]) || bm.topicSlug || "Topic";
                    return (
                      <div key={bm.id} className="group relative flex items-center justify-between gap-1">
                        <Link
                          to={targetPath as any}
                          onClick={onTopicSelect}
                          className={`flex-1 truncate rounded-lg px-2.5 py-1.5 text-xs transition-all ${
                            isActive
                              ? "bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30"
                              : "text-muted-foreground hover:bg-white/[0.03] hover:text-foreground border border-transparent"
                          }`}
                        >
                          <span className="truncate text-[12px]">{title}</span>
                        </Link>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            removeBookmark(bm.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-400 transition-opacity"
                          title="Remove bookmark"
                        >
                          <X className="size-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
});
