import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Edit3, Trash2, BookOpen, Clock, ArrowRight } from "lucide-react";
import { useUserDataStore } from "@/store/userDataStore";
import { TOPIC_SLUG_TITLE_MAP } from "@/data/learningCategories";
import { useState } from "react";

export const Route = createFileRoute("/_dashboard/dashboard/notes")({
  component: NotesPage,
});

function NotesPage() {
  const notesMap = useUserDataStore((s) => s.notes);
  const saveNote = useUserDataStore((s) => s.saveNote);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  const notesList = Object.values(notesMap);

  const handleEdit = (topicSlug: string, content: string) => {
    setSelectedTopic(topicSlug);
    setEditContent(content);
  };

  const handleSave = () => {
    if (selectedTopic) {
      saveNote(selectedTopic, editContent);
      setSelectedTopic(null);
      setEditContent("");
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-glass-border pb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight flex items-center gap-3">
            <FileText className="size-8 text-cyan-400" />
            Study Notes & Journal
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Access and manage all your personal notes saved across AI topics.
          </p>
        </div>
        <Link
          to="/dashboard/topics"
          className="inline-flex items-center gap-2 rounded-xl bg-neon-gradient px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg hover:opacity-90 transition-opacity"
        >
          Explore Topics <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Editor Modal / View */}
      {selectedTopic && (
        <div className="glass rounded-3xl p-6 border border-primary/40 space-y-4 bg-primary/5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-primary flex items-center gap-2">
              <Edit3 className="size-4" /> Edit note for: {TOPIC_SLUG_TITLE_MAP[selectedTopic] || selectedTopic}
            </h2>
            <button
              onClick={() => setSelectedTopic(null)}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Cancel
            </button>
          </div>
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            rows={5}
            className="w-full rounded-2xl bg-black/40 border border-glass-border p-4 text-sm outline-none focus:border-primary transition-colors"
            placeholder="Write your study notes, code snippets, or key takeaways..."
          />
          <div className="flex justify-end gap-2">
            <button
              onClick={handleSave}
              className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              Save Note
            </button>
          </div>
        </div>
      )}

      {/* Notes Grid */}
      {notesList.length === 0 ? (
        <div className="glass rounded-3xl p-12 text-center border border-glass-border space-y-4">
          <div className="grid size-12 place-items-center rounded-2xl bg-cyan-500/10 text-cyan-400 mx-auto">
            <FileText className="size-6" />
          </div>
          <h3 className="text-lg font-bold">No study notes yet</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            When studying any topic, click the Note tab to jot down key ideas, math formulas, or code snippets.
          </p>
          <Link
            to="/dashboard/topics"
            className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold hover:bg-white/20 transition-colors"
          >
            Browse Topics
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notesList.map((note) => {
            const topicTitle = TOPIC_SLUG_TITLE_MAP[note.topicSlug] || note.topicSlug;
            return (
              <div
                key={note.id}
                className="glass rounded-3xl p-6 border border-glass-border flex flex-col justify-between space-y-4 hover:border-primary/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Link
                      to={`/topics/${note.topicSlug}` as any}
                      className="text-base font-bold hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <BookOpen className="size-4 text-cyan-400 shrink-0" />
                      {topicTitle}
                    </Link>
                    <button
                      onClick={() => handleEdit(note.topicSlug, note.content)}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-white/5 transition-colors"
                      title="Edit note"
                    >
                      <Edit3 className="size-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-4 leading-relaxed bg-black/20 p-3 rounded-xl border border-white/5">
                    {note.content}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-muted-foreground/60 border-t border-glass-border pt-3">
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" /> Updated {new Date(note.updatedAt).toLocaleDateString()}
                  </span>
                  <Link
                    to={`/topics/${note.topicSlug}` as any}
                    className="text-primary font-medium hover:underline"
                  >
                    View Topic →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
