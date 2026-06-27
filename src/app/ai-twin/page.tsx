"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Brain, Database, Bell, ChevronDown, ChevronUp,
  Clock, Target, TrendingUp, Shield, AlertTriangle,
  Banknote, Home, Flag, Heart, Award, Lightbulb,
  ArrowRight,
  PiggyBank, HeartHandshake,
  SlidersHorizontal, Bot,
} from "lucide-react";

import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import SecurityBadges from "@/components/SecurityBadges";
import { cn } from "@/lib/utils";
import {
  mockCustomer, mockLifeEvents, mockTimeline,
  mockRecommendations, mockGoals,
} from "@/lib/mock-data";


const formatCurrency = (amount: number) =>
  "₹" + amount.toLocaleString("en-IN");

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const formatShortDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
  });

const lifeEventIconMap: Record<string, LucideIcon> = {
  banknote: Banknote,
  home: Home,
  "trending-up": TrendingUp,
  shield: Shield,
  flag: Flag,
  heart: Heart,
};

const timelineDotColors: Record<string, string> = {
  milestone: "#8b5cf6",
  recommendation: "#00AEEF",
  transaction: "#F4A900",
  alert: "#ef4444",
  goal: "#10b981",
};

const timelineTypeIcons: Record<string, LucideIcon> = {
  milestone: Award,
  recommendation: Lightbulb,
  transaction: TrendingUp,
  alert: AlertTriangle,
  goal: Target,
};

const eventTypeBadge: Record<string, { bg: string; text: string; label: string }> = {
  salary: { bg: "bg-emerald-100 dark:bg-emerald-500/20", text: "text-emerald-600 dark:text-emerald-400", label: "Salary" },
  emi: { bg: "bg-blue-100 dark:bg-blue-500/20", text: "text-blue-600 dark:text-blue-400", label: "EMI" },
  investment: { bg: "bg-amber-100 dark:bg-amber-500/20", text: "text-amber-600 dark:text-amber-400", label: "Investment" },
  fraud: { bg: "bg-red-100 dark:bg-red-500/20", text: "text-red-600 dark:text-red-400", label: "Fraud Alert" },
  milestone: { bg: "bg-purple-100 dark:bg-purple-500/20", text: "text-purple-600 dark:text-purple-400", label: "Milestone" },
};

const recommendationTypeIcons: Record<string, LucideIcon> = {
  investment: TrendingUp,
  saving: PiggyBank,
  alert: AlertTriangle,
  goal: Target,
  insurance: HeartHandshake,
};

const priorityBorderColors: Record<string, string> = {
  high: "border-l-red-500",
  medium: "border-l-gold",
  low: "border-l-gray-300 dark:border-l-gray-600",
};

const reasoningDetails: Record<string, { pattern: string; behavior: string; risk: string; impact: string }> = {
  R1: {
    pattern: "Monthly surplus of ₹8,000 consistently for 6 months",
    behavior: "You save 15% of income, matching goal-oriented behavior profile",
    risk: "Moderate risk — Bluechip funds align with your risk profile",
    impact: "+₹42,000 extra returns in 5 years | Goal ETA reduced by 11 months",
  },
  R2: {
    pattern: "Emergency fund at 60% of target (₹1.8L of ₹3L)",
    behavior: "Consistent SIP behavior suggests good savings discipline",
    risk: "Low risk — Emergency fund should be in liquid/debt instruments",
    impact: "6-month financial security achieved by December 2026",
  },
  R4: {
    pattern: "Retirement corpus at 60% of target trajectory",
    behavior: "Good long-term discipline but under-allocating to NPS (only ₹2L)",
    risk: "Medium risk — NPS equity allocation suitable for 20-year horizon",
    impact: "₹1.2 Cr additional retirement corpus by age 60",
  },
};

const overviewCards = [
  {
    icon: Database,
    title: "Memory Profile",
    value: "8+ years",
    description: "of financial history tracked",
    color: "#00AEEF",
  },
  {
    icon: Bell,
    title: "Life Events Detected",
    value: "1,247",
    description: "events processed",
    color: "#F4A900",
  },
  {
    icon: Brain,
    title: "AI Confidence Score",
    value: "94%",
    description: "recommendation accuracy",
    color: "#10b981",
  },
];

const forYouCards = mockRecommendations.filter((r) =>
  ["R1", "R3", "R5", "R6"].includes(r.id)
);

function GoalProgressRing({ current, target }: { current: number; target: number }) {
  const pct = Math.min((current / target) * 100, 100);
  const r = 36;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <svg className="w-24 h-24 -rotate-90 shrink-0" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="7" className="text-gray-100 dark:text-white/10" />
      <motion.circle
        cx="50" cy="50" r={r} fill="none"
        stroke="#00AEEF"
        strokeWidth="7" strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: offset }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <text
        x="50" y="50"
        textAnchor="middle" dominantBaseline="central"
        className="fill-navy dark:fill-white text-[14px] font-bold"
        transform="rotate(90, 50, 50)"
      >
        {Math.round(pct)}%
      </text>
    </svg>
  );
}

export default function AITwinPage() {
  const [expandedReasoning, setExpandedReasoning] = useState<Set<string>>(new Set());

  const toggleReasoning = (id: string) => {
    setExpandedReasoning((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const aiReasoningCards = mockRecommendations.filter((r) =>
    ["R1", "R2", "R4"].includes(r.id)
  );

  const displayGoals = mockGoals.slice(0, 3);

  return (
    <>
      <main>
        <section className="relative navy-gradient overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16">
          <div className="absolute top-0 -right-32 w-96 h-96 rounded-full bg-sbi/10 blur-[120px]" />
          <div className="absolute bottom-0 -left-32 w-80 h-80 rounded-full bg-gold/8 blur-[100px]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
                  <span className="text-gradient">Your AI Financial Twin</span>
                </h1>
                <p className="text-white/60 text-base sm:text-lg max-w-xl leading-relaxed">
                  Persistent memory across 8+ years of financial history
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="flex items-center gap-4"
              >
                <div className="flex items-center gap-3 glass-card px-4 py-3 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sbi to-blue-400 flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {mockCustomer.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground whitespace-nowrap">{mockCustomer.name}</p>
                    <p className="text-xs text-muted-foreground">Member since {mockCustomer.memberSince}</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm font-medium text-emerald-400">Active — Learning</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="relative -mt-8 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="initial"
              animate="show"
              variants={{
                initial: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
              }}
              className="grid sm:grid-cols-3 gap-4 sm:gap-6"
            >
              {overviewCards.map((card) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    variants={{
                      initial: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                    }}
                    className="glass-card p-5 sm:p-6 group hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: `${card.color}15` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: card.color }} />
                      </div>
                      <div>
                        <p className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">{card.value}</p>
                        <p className="text-xs font-medium text-muted-foreground">{card.title}</p>
                        <p className="text-[11px] text-muted-foreground/60 mt-0.5">{card.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-gray-50/50 dark:bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                >
                  <SectionHeading
                    title="Customer Timeline"
                    subtitle="Persistent memory — every event since 2018"
                  />
                </motion.div>

                <motion.div
                  initial="initial"
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={{
                    initial: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.06 } },
                  }}
                  className="mt-8 max-h-[500px] overflow-y-auto pr-2 space-y-0 relative scrollbar-thin"
                >
                  <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gray-200 dark:bg-white/10" />
                  {mockTimeline.map((event) => {
                    const DotColor = timelineDotColors[event.type] || "#00AEEF";
                    const TypeIcon = timelineTypeIcons[event.type] || Clock;
                    return (
                      <motion.div
                        key={event.id}
                        variants={{
                          initial: { opacity: 0, x: -20 },
                          show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
                        }}
                        className="relative flex items-start gap-4 pb-6 group"
                      >
                        <div className="relative z-10 shrink-0 mt-1">
                          <div
                            className="w-[38px] h-[38px] rounded-xl flex items-center justify-center border-2"
                            style={{
                              backgroundColor: `${DotColor}15`,
                              borderColor: `${DotColor}30`,
                            }}
                          >
                            <TypeIcon className="w-4 h-4" style={{ color: DotColor }} />
                          </div>
                        </div>
                        <div className="glass-card p-4 flex-1 group-hover:-translate-y-0.5 transition-all duration-200">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-foreground">{event.title}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">{event.description}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-[11px] font-medium text-muted-foreground">{formatShortDate(event.date)}</p>
                              {event.amount && (
                                <p className="text-xs font-semibold text-sbi mt-0.5">{formatCurrency(event.amount)}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="mt-4"
                >
                  <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors">
                    <Clock className="w-4 h-4" />
                    Full History
                  </button>
                </motion.div>
              </div>

              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                >
                  <SectionHeading
                    title="Life Events"
                    subtitle="Real-time event detection & monitoring"
                  />
                </motion.div>

                <motion.div
                  initial="initial"
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={{
                    initial: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
                  }}
                  className="mt-8 space-y-3"
                >
                  {mockLifeEvents.map((event) => {
                    const Icon = lifeEventIconMap[event.icon] || Bell;
                    const badge = eventTypeBadge[event.type] || eventTypeBadge.milestone;
                    return (
                      <motion.div
                        key={event.id}
                        variants={{
                          initial: { opacity: 0, y: 15 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                        }}
                        className="glass-card p-4 flex items-start gap-3 hover:-translate-y-0.5 transition-all duration-200 group cursor-default"
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${badge.label === "Salary" ? "#10b981" : badge.label === "EMI" ? "#3b82f6" : badge.label === "Investment" ? "#F4A900" : badge.label === "Fraud Alert" ? "#ef4444" : "#8b5cf6"}15` }}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{ color: badge.label === "Salary" ? "#10b981" : badge.label === "EMI" ? "#3b82f6" : badge.label === "Investment" ? "#F4A900" : badge.label === "Fraud Alert" ? "#ef4444" : "#8b5cf6" }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="text-sm font-semibold text-foreground">{event.title}</p>
                            <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold", badge.bg, badge.text)}>
                              {badge.label}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">{event.description}</p>
                          <p className="text-[11px] text-muted-foreground/60 mt-1">{formatDate(event.date)}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="mt-4"
                >
                  <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-sm font-semibold text-foreground hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <SlidersHorizontal className="w-4 h-4" />
                    Configure Life Events
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                title="AI Reasoning Engine"
                subtitle="How LifeTwin makes decisions"
              />
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{
                initial: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.12 } },
              }}
              className="grid lg:grid-cols-3 gap-6 mt-12"
            >
              {aiReasoningCards.map((rec) => {
                const Icon = recommendationTypeIcons[rec.type] || Lightbulb;
                const details = reasoningDetails[rec.id];
                const isExpanded = expandedReasoning.has(rec.id);
                const borderClass = priorityBorderColors[rec.priority] || "border-l-gray-300";

                return (
                  <motion.div
                    key={rec.id}
                    variants={{
                      initial: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                    }}
                    className={cn("glass-card overflow-hidden border-l-4", borderClass)}
                  >
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-sbi/10 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-sbi" />
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {rec.type}
                        </span>
                      </div>

                      <h3 className="text-base font-semibold text-foreground mb-1.5">{rec.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{rec.description}</p>

                      <div className="mb-4">
                        <p className="text-xs font-medium text-sbi">{rec.impact}</p>
                      </div>

                      <button
                        onClick={() => toggleReasoning(rec.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        Why this recommendation?
                      </button>

                      {isExpanded && details && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.3 }}
                          className="mt-4 pt-4 border-t border-gray-100 dark:border-white/10 space-y-3"
                        >
                          <ReasoningRow label="Detected Pattern" value={details.pattern} />
                          <ReasoningRow label="Behavior Match" value={details.behavior} />
                          <ReasoningRow label="Risk Assessment" value={details.risk} />
                          <ReasoningRow label="Expected Impact" value={details.impact} />
                        </motion.div>
                      )}
                    </div>

                    <div className="px-5 pb-5">
                      <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sbi to-blue-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-sbi/20 transition-all">
                        {rec.actionLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-gray-50/50 dark:bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                title="Goal Planning & Projections"
                subtitle="AI-powered tracking with smart projections"
              />
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{
                initial: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.1 } },
              }}
              className="grid lg:grid-cols-3 gap-6 mt-12"
            >
              {displayGoals.map((goal) => {
                const progress = Math.round((goal.currentAmount / goal.targetAmount) * 100);
                return (
                  <motion.div
                    key={goal.id}
                    variants={{
                      initial: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                    }}
                    className="premium-card p-6 group hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-base font-semibold text-foreground">{goal.title}</h3>
                        <p className="text-2xl font-bold text-navy dark:text-white mt-1">{formatCurrency(goal.targetAmount)}</p>
                      </div>
                      <GoalProgressRing current={goal.currentAmount} target={goal.targetAmount} />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Current</span>
                        <span className="font-semibold text-foreground">{formatCurrency(goal.currentAmount)}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className={cn(
                          "font-semibold",
                          goal.status === "on_track" ? "text-emerald-500" : "text-red-500"
                        )}>
                          {progress}%
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold",
                          goal.status === "on_track"
                            ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                            : "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400"
                        )}>
                          {goal.status === "on_track" ? "On Track" : "Behind"}
                        </span>
                      </div>

                      <div className="relative pt-4">
                        <div className="h-2 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-sbi to-blue-400"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                          />
                        </div>
                      </div>

                      <div className="pt-2">
                        <p className="text-xs text-muted-foreground">
                          Target: <span className="font-medium text-foreground">{formatDate(goal.deadline)}</span>
                        </p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Bot className="w-3.5 h-3.5 text-sbi" />
                          <p className="text-xs text-sbi font-medium">
                            {goal.status === "on_track"
                              ? `On track to complete by ${formatDate(goal.deadline)}`
                              : "Behind schedule — review your contribution"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-5 pt-4 border-t border-gray-100 dark:border-white/10">
                      <button className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 text-xs font-semibold text-foreground hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                        Adjust Goal
                      </button>
                      <button className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded-lg bg-navy text-white text-xs font-semibold hover:bg-navy-light transition-colors">
                        View All Goals
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                title="For You"
                subtitle="AI-powered financial intelligence"
              />
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{
                initial: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.08 } },
              }}
              className="grid sm:grid-cols-2 gap-5 mt-12"
            >
              {forYouCards.map((rec) => {
                const Icon = recommendationTypeIcons[rec.type] || Lightbulb;
                return (
                  <motion.div
                    key={rec.id}
                    variants={{
                      initial: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                    }}
                    className="glass-card p-5 sm:p-6 group hover:-translate-y-1.5 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-sbi/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-sbi" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-foreground">{rec.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{rec.description}</p>
                        <p className="text-xs font-semibold text-gold mt-2">{rec.impact}</p>
                        <button className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-gold to-gold-light text-navy text-xs font-bold hover:shadow-lg hover:shadow-gold/20 transition-all">
                          {rec.actionLabel} <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="py-16 navy-gradient relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,174,239,0.08),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(244,169,0,0.05),transparent_50%)]" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <SecurityBadges />
              <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                All AI processing happens within SBI&apos;s secure infrastructure. Your data never leaves the bank.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function ReasoningRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">{label}</p>
      <p className="text-xs text-foreground leading-relaxed">{value}</p>
    </div>
  );
}
