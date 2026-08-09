import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu } from "lucide-react";

const LOADING_MESSAGES = [
  "Initializing Neural Core...",
  "Connecting Knowledge Graph...",
  "Building Intelligence...",
  "Loading AI Modules...",
  "Synchronizing Learning Engine...",
];

export function AiOsLoadingScreen() {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712] text-foreground">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0%,transparent_70%)]" />

      <div className="relative flex flex-col items-center gap-6 p-8 text-center">
        {/* Holographic Spinning Neural Core Ring */}
        <div className="relative grid size-24 place-items-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/40"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 rounded-full border-2 border-cyan-400/20"
          />
          <div className="grid size-14 place-items-center rounded-2xl bg-neon-gradient text-white shadow-[0_0_30px_rgba(59,130,246,0.6)]">
            <Cpu className="size-7 animate-pulse" />
          </div>
        </div>

        {/* Brand Name */}
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            AI <span className="text-gradient">Nexus OS</span>
          </h2>
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
            v2.0 Neural Engine
          </p>
        </div>

        {/* Cycling Loading Text */}
        <div className="h-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="font-mono text-xs text-cyan-400"
            >
              {LOADING_MESSAGES[msgIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Glowing Progress bar line */}
        <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-full bg-neon-gradient"
          />
        </div>
      </div>
    </div>
  );
}
