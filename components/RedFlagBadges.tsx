"use client";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";

interface RedFlagBadgesProps {
  flags: string[];
}

export function RedFlagBadges({ flags }: RedFlagBadgesProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-1.5 text-xs font-bold text-neonRed uppercase tracking-widest">
        <AlertTriangle size={14} /> Red Flags
      </div>
      <div className="flex flex-wrap gap-3">
        <AnimatePresence mode="wait">
          {flags.map((flag, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="px-4 py-2 rounded-xl border border-neonPurple/30 bg-neonPurple/5 text-neonPurple text-sm font-semibold"
            >
              {flag}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
