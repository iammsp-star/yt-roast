"use client";
import { motion } from "framer-motion";
import { Download, Share2, AlertCircle } from "lucide-react";
import { BrainRotGauge } from "@/components/BrainRotGauge";
import { RedFlagBadges } from "@/components/RedFlagBadges";
import { Button } from "@/components/ui/button";
import type { RoastReport } from "@/lib/gemini";

interface RoastCardProps {
  report: RoastReport;
  channelTitle?: string | null;
  onReset: () => void;
}

export function RoastCard({
  report,
  channelTitle,
  onReset,
}: RoastCardProps) {
  const download = () => {
    const content = [
      report.roastTitle,
      `Brain Rot Score: ${report.brainRotScore}/100`,
      "",
      "Red Flags:",
      ...report.redFlags.map((f) => `- ${f}`),
      "",
      report.brutalPersonalityDescription,
      "",
      `Top Obsession: ${report.topObsession}`,
      `Prescription: ${report.prescription}`,
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tuberoast-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-[2rem] border border-neonPurple/30 bg-roastPanel p-8 md:p-12 shadow-[0_0_40px_rgba(188,19,254,0.15)] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(188,19,254,0.04),rgba(255,0,85,0.04))] pointer-events-none" />
      <div
        className="absolute -top-16 -right-16 w-72 h-72 bg-neonPurple/20 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-neonRed animate-pulse-fast" />
              Roast Report
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              {report.roastTitle}
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Button variant="outline" onClick={download} size="sm" iconLeft={<Download className="w-4 h-4 shrink-0" />}>
              Download Card
            </Button>
            <Button variant="ghost" size="sm" iconLeft={<Share2 className="w-4 h-4 shrink-0" />}>
              Share
            </Button>
          </div>
        </div>

        <BrainRotGauge score={report.brainRotScore} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <RedFlagBadges flags={report.redFlags} />
          </div>
          <div className="bg-slate-900/50 border border-neonPurple/20 p-5 rounded-2xl">
            <h3 className="text-sm font-bold text-neonPurple uppercase tracking-widest mb-3">
              Top Obsession
            </h3>
            <p className="text-slate-200">{report.topObsession}</p>
          </div>
        </div>

        <div className="bg-[#0a0a0a] border border-neonRed/30 p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-neonRed" />
          <h3 className="text-sm font-bold text-neonRed uppercase tracking-widest mb-3">
            Brutal Personality Breakdown
          </h3>
          <p className="text-slate-300 leading-relaxed">
            {report.brutalPersonalityDescription}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-neonPurple/20">
          <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-neonCyan" />
            Channel: {channelTitle ?? "Unknown"}
          </div>
          <Button variant="ghost" onClick={onReset} size="sm" iconLeft={<AlertCircle className="w-4 h-4 shrink-0" />}>
            Roast Again
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
