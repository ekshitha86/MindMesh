import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, Download, Lock, CheckCircle2 } from "lucide-react";
import { useUserDataStore } from "@/store/userDataStore";
import { useAuthStore } from "@/store/authStore";
import { TOPICS } from "@/data/topics";
import type { Category } from "@/data/topics";

export const Route = createFileRoute("/_dashboard/dashboard/certificates")({
  head: () => ({ meta: [{ title: "Certificates — AI Nexus" }] }),
  component: CertificatesPage,
});

const CATEGORY_PATHS: { category: Category; label: string; requiredSlugs: string[] }[] = [
  {
    category: "Deep Learning",
    label: "Deep Learning Mastery",
    requiredSlugs: ["deep-learning", "ann", "cnn", "rnn", "lstm"],
  },
  {
    category: "Transformers",
    label: "Transformer Architecture Expert",
    requiredSlugs: ["transformers", "attention", "bert", "gpt-llms"],
  },
  {
    category: "LLMs",
    label: "Large Language Models Specialist",
    requiredSlugs: ["prompt-engineering", "fine-tuning", "embeddings", "vector-databases"],
  },
  {
    category: "Agents",
    label: "AI Agents & RAG Engineer",
    requiredSlugs: ["rag", "ai-agents", "langchain"],
  },
  {
    category: "Foundations",
    label: "AI Foundations Certified",
    requiredSlugs: ["artificial-intelligence", "machine-learning"],
  },
];

function CertificateCard({ cert, completedSlugs, userName, index }: {
  cert: typeof CATEGORY_PATHS[0];
  completedSlugs: Set<string>;
  userName: string;
  index: number;
}) {
  const completed = cert.requiredSlugs.filter((s) => completedSlugs.has(s));
  const progress = completed.length / cert.requiredSlugs.length;
  const isUnlocked = progress === 1;

  const handleDownload = () => {
    // In a real app: generate PDF certificate
    const text = `CERTIFICATE OF COMPLETION\n\nThis certifies that\n${userName}\nhas successfully completed\n${cert.label}\n\nAI Nexus Academy\n${new Date().toLocaleDateString()}`;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${cert.label.replace(/\s+/g, "_")}_Certificate.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`glass rounded-3xl p-7 transition-all ${isUnlocked ? "border-primary/30" : ""}`}
    >
      {/* Certificate Header */}
      <div className={`relative overflow-hidden rounded-2xl p-6 mb-5 ${
        isUnlocked
          ? "bg-neon-gradient"
          : "bg-glass-border"
      }`}>
        {isUnlocked && (
          <div className="pointer-events-none absolute inset-0 opacity-20 grid-noise" />
        )}
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest opacity-70 font-medium text-white">
              {isUnlocked ? "Certificate of Completion" : "Locked"}
            </p>
            <h3 className={`mt-2 font-display text-lg font-semibold ${isUnlocked ? "text-white" : "text-muted-foreground"}`}>
              {cert.label}
            </h3>
            {isUnlocked && (
              <p className="mt-1 text-xs text-white/70">{userName} · AI Nexus Academy</p>
            )}
          </div>
          <div className={`grid size-14 place-items-center rounded-2xl ${isUnlocked ? "bg-white/20" : "bg-glass"}`}>
            {isUnlocked ? (
              <Award className="size-7 text-white" />
            ) : (
              <Lock className="size-7 text-muted-foreground" />
            )}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Required Topics</span>
          <span className={`font-medium ${isUnlocked ? "text-primary" : ""}`}>
            {completed.length}/{cert.requiredSlugs.length}
          </span>
        </div>
        <div className="h-2 rounded-full bg-glass-border overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full rounded-full bg-neon-gradient"
          />
        </div>

        <div className="grid grid-cols-2 gap-1.5 mt-3">
          {cert.requiredSlugs.map((slug) => {
            const topic = TOPICS.find((t) => t.slug === slug);
            const done = completedSlugs.has(slug);
            return (
              <div key={slug} className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs ${
                done ? "bg-primary/10 text-primary" : "text-muted-foreground"
              }`}>
                <CheckCircle2 className={`size-3 shrink-0 ${done ? "text-primary" : "text-muted-foreground/40"}`} />
                <span className="truncate">{topic?.title ?? slug}</span>
              </div>
            );
          })}
        </div>
      </div>

      {isUnlocked && (
        <button
          onClick={handleDownload}
          id={`download-cert-${cert.category}`}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-neon-gradient py-2.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02]"
        >
          <Download className="size-4" /> Download Certificate
        </button>
      )}
    </motion.div>
  );
}

function CertificatesPage() {
  const progressMap = useUserDataStore((s) => s.progressMap);
  const user = useAuthStore((s) => s.user);

  const completedSlugs = new Set(
    Object.entries(progressMap)
      .filter(([, p]) => p.status === "completed")
      .map(([slug]) => slug)
  );

  const unlockedCount = CATEGORY_PATHS.filter(
    (c) => c.requiredSlugs.every((s) => completedSlugs.has(s))
  ).length;

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-primary/15 border border-primary/30">
          <Award className="size-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-semibold">Certificates</h1>
          <p className="text-sm text-muted-foreground">
            {unlockedCount}/{CATEGORY_PATHS.length} certificates earned
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {CATEGORY_PATHS.map((cert, i) => (
          <CertificateCard
            key={cert.category}
            cert={cert}
            completedSlugs={completedSlugs}
            userName={user?.fullName ?? "Learner"}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
