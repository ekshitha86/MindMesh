import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  BookOpen,
  Atom,
  Bot,
  Lightbulb,
  LineChart,
  Globe,
  Settings,
  Search,
} from "lucide-react";

interface NodeItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  position: string; // Tailwind positioning
  delay: number;
}

const FLOATING_NODES: NodeItem[] = [
  {
    id: "ai",
    label: "AI Core",
    icon: <Brain className="size-4 text-cyan-400" />,
    position: "top-20 left-4 hidden xl:flex",
    delay: 0,
  },
  {
    id: "learning",
    label: "Learning Matrix",
    icon: <BookOpen className="size-4 text-blue-400" />,
    position: "top-1/3 right-5 hidden xl:flex",
    delay: 1.2,
  },
  {
    id: "neural",
    label: "Neural Network",
    icon: <Atom className="size-4 text-purple-400" />,
    position: "bottom-32 left-6 hidden 2xl:flex",
    delay: 2.4,
  },
  {
    id: "robot",
    label: "Autonomous AI",
    icon: <Bot className="size-4 text-emerald-400" />,
    position: "bottom-20 right-8 hidden xl:flex",
    delay: 0.8,
  },
  {
    id: "ideas",
    label: "Synthesis",
    icon: <Lightbulb className="size-4 text-amber-400" />,
    position: "top-1/4 left-8 hidden 2xl:flex",
    delay: 1.8,
  },
  {
    id: "graph",
    label: "Knowledge Graph",
    icon: <LineChart className="size-4 text-rose-400" />,
    position: "top-2/3 left-4 hidden 2xl:flex",
    delay: 3.0,
  },
];

export function FloatingKnowledgeNodes() {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden select-none">
      {FLOATING_NODES.map((node) => (
        <motion.div
          key={node.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{
            opacity: [0.6, 0.9, 0.6],
            y: [-6, 6, -6],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: node.delay,
          }}
          className={`absolute ${node.position} items-center gap-2 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-white/10 px-3 py-2 text-xs shadow-[0_8px_24px_rgba(0,0,0,0.4)] pointer-events-auto hover:border-cyan-500/50 hover:bg-slate-900/80 transition-all cursor-pointer group`}
          title={node.label}
        >
          <div className="grid size-6 place-items-center rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
            {node.icon}
          </div>
          <span className="font-mono text-[11px] font-medium text-slate-300 group-hover:text-cyan-300 transition-colors">
            {node.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
