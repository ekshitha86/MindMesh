import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap, Eye, Network, Database, Bot, Sparkles, Cpu, Layers } from "lucide-react";

interface TopicHeroVisualizationProps {
  category: string;
  topicTitle: string;
}

export function TopicHeroVisualization({ category, topicTitle }: TopicHeroVisualizationProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const catLower = category.toLowerCase();
  const titleLower = topicTitle.toLowerCase();

  // 1. Transformer / Attention Visualization
  if (catLower.includes("transformer") || titleLower.includes("attention") || titleLower.includes("bert") || titleLower.includes("gpt")) {
    return (
      <div className="glass-card rounded-3xl p-6 relative overflow-hidden border border-cyan-500/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Zap className="size-5 text-amber-400" />
            <h3 className="text-sm font-bold tracking-tight">Transformer Multi-Head Attention Matrix</h3>
          </div>
          <span className="hud-badge">Q × K^T / √d_k</span>
        </div>

        <div className="grid grid-cols-4 gap-2 pt-2">
          {["Query (Q)", "Key (K)", "Value (V)", "Softmax Output"].map((label, idx) => (
            <div
              key={label}
              className={`p-3 rounded-2xl border text-center transition-all ${
                activeStep === idx
                  ? "bg-amber-500/20 border-amber-500/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                  : "bg-white/[0.02] border-white/10 text-muted-foreground"
              }`}
            >
              <p className="text-[11px] font-mono font-semibold">{label}</p>
              <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  animate={{ width: activeStep === idx ? "100%" : "30%" }}
                  className="h-full bg-amber-400"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 2. CNN / Computer Vision Visualization
  if (catLower.includes("vision") || titleLower.includes("cnn") || titleLower.includes("image")) {
    return (
      <div className="glass-card rounded-3xl p-6 relative overflow-hidden border border-sky-500/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Eye className="size-5 text-sky-400" />
            <h3 className="text-sm font-bold tracking-tight">2D Convolutional Kernel Filter Window</h3>
          </div>
          <span className="hud-badge">Feature Maps</span>
        </div>

        <div className="flex items-center justify-center gap-4 py-4">
          <div className="grid grid-cols-4 gap-1 p-2 rounded-xl bg-black/40 border border-white/10">
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: activeStep === i % 4 ? [1, 1.2, 1] : 1,
                  backgroundColor: activeStep === i % 4 ? "#38bdf8" : "#1e293b",
                }}
                className="size-6 rounded-md"
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground font-mono">→ 3x3 Conv →</span>
          <div className="grid grid-cols-2 gap-1 p-2 rounded-xl bg-sky-500/10 border border-sky-500/30">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="size-6 rounded-md bg-sky-400/80 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 3. RAG / Vector Database Visualization
  if (catLower.includes("retrieval") || titleLower.includes("rag") || titleLower.includes("vector")) {
    return (
      <div className="glass-card rounded-3xl p-6 relative overflow-hidden border border-purple-500/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Database className="size-5 text-purple-400" />
            <h3 className="text-sm font-bold tracking-tight">Vector Search & RAG Knowledge Retrieval</h3>
          </div>
          <span className="hud-badge">Cosine Distance &lt; 0.15</span>
        </div>

        <div className="flex items-center justify-around py-2">
          <div className="p-3 rounded-2xl bg-purple-500/15 border border-purple-500/30 text-center">
            <p className="text-xs font-mono font-bold text-purple-300">User Query</p>
            <p className="text-[10px] text-muted-foreground">Embedding [1536d]</p>
          </div>
          <div className="h-0.5 w-12 bg-purple-500/50 animate-pulse" />
          <div className="p-3 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-center">
            <p className="text-xs font-mono font-bold text-cyan-300">Vector Index</p>
            <p className="text-[10px] text-muted-foreground">HNSW Nearest Cluster</p>
          </div>
          <div className="h-0.5 w-12 bg-purple-500/50 animate-pulse" />
          <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-center">
            <p className="text-xs font-mono font-bold text-emerald-300">Context Docs</p>
            <p className="text-[10px] text-muted-foreground">Augmented Prompt</p>
          </div>
        </div>
      </div>
    );
  }

  // Default AI Neural Network Graph Visualization
  return (
    <div className="glass-card rounded-3xl p-6 relative overflow-hidden border border-primary/30">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Network className="size-5 text-primary" />
          <h3 className="text-sm font-bold tracking-tight">Multi-Layer Artificial Neural Network</h3>
        </div>
        <span className="hud-badge">Forward Pass Active</span>
      </div>

      <div className="flex items-center justify-around py-4">
        {["Input Layer", "Hidden Layer 1", "Hidden Layer 2", "Output Layer"].map((layer, idx) => (
          <div key={layer} className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-mono text-muted-foreground">{layer}</span>
            <div className="flex flex-col gap-2">
              {Array.from({ length: idx === 3 ? 2 : 3 }).map((_, nIdx) => (
                <motion.div
                  key={nIdx}
                  animate={{
                    scale: activeStep === idx ? [1, 1.2, 1] : 1,
                    backgroundColor: activeStep === idx ? "#3b82f6" : "#1e293b",
                  }}
                  className="size-4 rounded-full border border-primary/50 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
