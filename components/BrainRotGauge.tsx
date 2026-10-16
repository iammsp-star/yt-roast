"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface BrainRotGaugeProps {
  score: number;
}

export function BrainRotGauge({ score }: BrainRotGaugeProps) {
  const color =
    score < 40
      ? "text-neonCyan"
      : score < 70
        ? "text-neonYellow"
        : "text-neonRed";

  return (
    <div className="w-full max-w-xs">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-500 uppercase tracking-widest">
          Brain Rot Score
        </span>
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn("text-3xl font-black", color)}
        >
          {score}
        </motion.span>
      </div>
      <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden border border-neonPurple/20 relative">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(score, 5)}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-neonPurple via-neonRed to-neonCyan shadow-[0_0_15px_rgba(255,0,85,0.6)]"
        />
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-slate-500 uppercase tracking-widest">
        <span>Pure</span>
        <span>Rotten</span>
      </div>
    </div>
  );
}
