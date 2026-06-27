"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FinancialHealthScoreProps {
  score: number;
}

function getScoreColor(score: number): string {
  if (score < 40) return "#ef4444";
  if (score < 70) return "#f59e0b";
  return "#10b981";
}

function getScoreLabel(score: number): string {
  if (score < 40) return "Needs Attention — Key areas require immediate improvement";
  if (score < 70) return "Fair — On the right track with room for growth";
  return "Excellent — Your finances are in great shape";
}

export function FinancialHealthScore({ score }: FinancialHealthScoreProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const circumference = 2 * Math.PI * 80;
  const clampedScore = Math.max(0, Math.min(100, score));
  const color = getScoreColor(clampedScore);
  const label = getScoreLabel(clampedScore);
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(clampedScore), 100);
    return () => clearTimeout(timer);
  }, [clampedScore]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-52 h-52">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            className="text-gray-100 dark:text-white/5"
          />
          <motion.circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-5xl font-bold tracking-tight"
            style={{ color }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          >
            {animatedScore}
          </motion.span>
          <span className="text-xs font-medium text-muted-foreground mt-1">
            Financial Health
          </span>
        </div>
      </div>
      <div
        className={cn(
          "text-sm text-center max-w-xs px-3 py-1.5 rounded-full font-medium",
          clampedScore < 40 && "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400",
          clampedScore >= 40 && clampedScore < 70 && "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400",
          clampedScore >= 70 && "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        )}
      >
        {label}
      </div>
    </div>
  );
}
export default FinancialHealthScore;
