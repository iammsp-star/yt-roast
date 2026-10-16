"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const MESSAGES = [
  "Analyzing your 3 AM video rabbit holes...",
  "Calculating brain rot coefficient...",
  "Judging your life choices...",
  "Scanning for cringe...",
  "Consulting the algorithm gods...",
  "Measuring emotional damage...",
  "Compiling your rap sheet...",
  "Assigning blame...",
  "Determining how much grass you need to touch...",
];

export function Loading() {
  const [msg, setMsg] = useState(MESSAGES[0]);
  useEffect(() => {
    const timer = setInterval(() => {
      const i = MESSAGES.indexOf(msg);
      setMsg(MESSAGES[(i + 1) % MESSAGES.length]);
    }, 1100);
    return () => clearInterval(timer);
  }, [msg]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="w-16 h-16 border-4 border-neonPurple/20 border-t-neonRed rounded-full flex items-center justify-center"
      >
        <Loader2 className="w-8 h-8 text-neonCyan" />
      </motion.div>
      <h2 className="text-neonRed text-xl font-bold tracking-tighter">
        {msg}
      </h2>
      <p className="text-slate-500 text-sm">Roasting in progress&hellip;</p>
    </div>
  );
}
