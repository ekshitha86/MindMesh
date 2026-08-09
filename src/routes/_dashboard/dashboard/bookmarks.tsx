import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bookmark, Trash2, ExternalLink, BookOpen, FileText, Code, Globe } from "lucide-react";
import { useUserDataStore } from "@/store/userDataStore";
import type { BookmarkKind } from "@/types/platform";
import { AiEmptyState } from "@/components/shared/AiEmptyState";

export const Route = createFileRoute("/_dashboard/dashboard/bookmarks")({
  head: () => ({ meta: [{ title: "Bookmarks — AI Nexus" }] }),
  component: BookmarksPage,
});

const KIND_ICONS: Record<BookmarkKind, React.ReactNode> = {
  topic: <BookOpen className="size-4" />,
  interview_question: <FileText className="size-4" />,
  paper: <FileText className="size-4" />,
  project: <Code className="size-4" />,
  algorithm: <Code className="size-4" />,
  resource: <Globe className="size-4" />,
};

const KIND_LABELS: Record<BookmarkKind, string> = {
  topic: "Topic",
  interview_question: "Interview Q",
  paper: "Paper",
  project: "Project",
  algorithm: "Algorithm",
  resource: "Resource",
};

function BookmarksPage() {
  const bookmarks = useUserDataStore((s) => s.bookmarks);
  const removeBookmark = useUserDataStore((s) => s.removeBookmark);

  const grouped = bookmarks.reduce<Record<BookmarkKind, typeof bookmarks>>((acc, bm) => {
    if (!acc[bm.kind]) acc[bm.kind] = [];
    acc[bm.kind].push(bm);
    return acc;
  }, {} as any);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-2xl bg-amber-500/15 border border-amber-500/30">
          <Bookmark className="size-5 text-amber-400" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold">Bookmarks Engine</h1>
          <p className="text-xs font-mono text-muted-foreground">{bookmarks.length} saved knowledge items</p>
        </div>
      </div>

      {bookmarks.length === 0 ? (
        <AiEmptyState
          icon={<Bookmark className="size-8 text-amber-400" />}
          title="No Knowledge Items Bookmarked"
          description="Bookmark AI topics, research papers, interview questions, and key code implementations as you explore the curriculum."
          actionText="Explore Topics"
          actionTo="/dashboard/topics"
        />
      ) : (
        <div className="space-y-8">
          {(Object.entries(grouped) as [BookmarkKind, typeof bookmarks][]).map(([kind, items]) => (
            <section key={kind}>
              <h2 className="mb-4 flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
                {KIND_ICONS[kind]} {KIND_LABELS[kind]}s ({items.length})
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((bm, i) => (
                  <motion.div
                    key={bm.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass-card group rounded-2xl p-5"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-cyan-400">
                        {KIND_ICONS[kind]}
                        <span>{KIND_LABELS[kind]}</span>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {bm.url && (
                          <a href={bm.url} target="_blank" rel="noreferrer" className="rounded-lg p-1.5 hover:bg-white/10 text-muted-foreground hover:text-foreground">
                            <ExternalLink className="size-3.5" />
                          </a>
                        )}
                        <button
                          onClick={() => removeBookmark(bm.id)}
                          className="rounded-lg p-1.5 hover:bg-rose-500/10 text-muted-foreground hover:text-rose-400"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                    <h3 className="mt-3 font-semibold text-sm">{bm.title}</h3>
                    {bm.description && <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{bm.description}</p>}
                    <p className="mt-3 text-[10px] font-mono text-muted-foreground/60">
                      Saved {new Date(bm.createdAt).toLocaleDateString()}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
