"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Banknote, Brain, Target, Lightbulb, CheckCircle, TrendingUp, RefreshCw,
  ChevronLeft, ChevronRight, Play, Pause, RotateCcw, Clock, Check,
  Sparkles, ArrowRight, BarChart3, Fingerprint,
  Zap, Shield, Star, Smartphone,
} from "lucide-react";
import Footer from "@/components/Footer";
import SecurityBadges from "@/components/SecurityBadges";
import QRCodeDisplay from "@/components/QRCode";
import { demoSteps } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import Link from "next/link";

const iconMap: Record<string, LucideIcon> = {
  banknote: Banknote,
  brain: Brain,
  target: Target,
  lightbulb: Lightbulb,
  "check-circle": CheckCircle,
  "trending-up": TrendingUp,
  "refresh-cw": RefreshCw,
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

function ProgressRing({ progress, size = 100, strokeWidth = 6, color = "#F4A900" }: { progress: number; size?: number; strokeWidth?: number; color?: string }) {
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (progress / 100) * c;
  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={strokeWidth} />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
    </svg>
  );
}

const analysisTags = ["Income", "Spending", "EMIs", "Goals", "Risk", "Market"];

function ConfettiPiece({ index }: { index: number }) {
  const colors = ["#F4A900", "#00AEEF", "#10b981", "#8b5cf6", "#ef4444", "#ec4899"];
  const color = colors[index % colors.length];
  const angle = (index / 12) * 360;
  const dist = 60 + (index * 7) % 80;
  const x = Math.cos((angle * Math.PI) / 180) * dist;
  const y = Math.sin((angle * Math.PI) / 180) * dist;
  return (
    <motion.div
      className="absolute w-2 h-2 rounded-sm"
      style={{ backgroundColor: color, left: "50%", top: "50%" }}
      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
      animate={{ x, y, opacity: 0, scale: 0, rotate: 360 }}
      transition={{ duration: 1.5, delay: index * 0.05, ease: "easeOut" }}
    />
  );
}

export default function DemoPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [timer, setTimer] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [showCompletion, setShowCompletion] = useState(false);
  const [analyzingProgress, setAnalyzingProgress] = useState(0);
  const [approvedTags, setApprovedTags] = useState<string[]>([]);
  const [txnId] = useState(() => String(Date.now()).slice(-8));
  const [showBiometric, setShowBiometric] = useState(false);
  const [showSparkle] = useState(true);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSteps = demoSteps.length;
  const step = demoSteps[currentStep - 1];
  const StepIcon = iconMap[step?.icon] || Brain;

  const goToStep = useCallback((s: number) => {
    if (s >= 1 && s <= totalSteps) {
      setCurrentStep(s);
      setShowCompletion(false);
      setShowBiometric(false);
      setAnalyzingProgress(0);
      setApprovedTags([]);
    }
    if (s > totalSteps) {
      setShowCompletion(true);
    }
  }, [totalSteps]);

  const goNext = useCallback(() => goToStep(currentStep + 1), [currentStep, goToStep]);
  const goPrev = useCallback(() => goToStep(currentStep - 1), [currentStep, goToStep]);
  const restart = useCallback(() => {
    goToStep(1);
    setTimer(0);
    setIsTimerRunning(true);
    setShowCompletion(false);
  }, [goToStep]);

  const toggleAutoPlay = useCallback(() => {
    setIsAutoPlay((p) => !p);
  }, []);

  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = setInterval(() => setTimer((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  useEffect(() => {
    if (!isAutoPlay) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }
    autoPlayTimerRef.current = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= totalSteps) {
          setShowCompletion(true);
          setIsAutoPlay(false);
          return prev;
        }
        return prev + 1;
      });
    }, 8000);
    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlay, totalSteps]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === " ") { e.preventDefault(); toggleAutoPlay(); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, toggleAutoPlay]);

  useEffect(() => {
    if (currentStep !== 2) return;
    const timer = setInterval(() => {
      setAnalyzingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setApprovedTags(analysisTags);
          return 100;
        }
        const idx = Math.floor(prev / 16);
        setApprovedTags((prevTags) => {
          if (idx < analysisTags.length && !prevTags.includes(analysisTags[idx])) {
            return [...prevTags, analysisTags[idx]];
          }
          return prevTags;
        });
        return prev + 4;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [currentStep]);

  useEffect(() => {
    if (currentStep === 5) {
      const t = setTimeout(() => setShowBiometric(true), 1500);
      return () => clearTimeout(t);
    }
  }, [currentStep]);



  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  const [direction, setDirection] = useState(1);
  const handleNext = () => {
    setDirection(1);
    goNext();
  };
  const handlePrev = () => {
    setDirection(-1);
    goPrev();
  };

  return (
    <div className="min-h-screen navy-gradient">
      <div className="relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-sbi/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full bg-gold/5 blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2"
          >
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gradient tracking-tight">
                The LifeTwin Journey
              </h1>
              <p className="text-white/50 text-sm sm:text-base mt-1">
                Experience the complete Agentic AI loop in under 2 minutes
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="glass rounded-lg px-3 py-1.5 flex items-center gap-2">
                <span className="text-white/50 text-xs font-medium">Step</span>
                <span className="text-white font-bold text-sm">
                  {showCompletion ? totalSteps : currentStep} of {totalSteps}
                </span>
              </div>
              <div className="glass rounded-lg px-3 py-1.5 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-sbi" />
                <span className="text-white text-sm font-mono">{formatTime(timer)}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={restart}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/20 text-white/70 hover:text-white hover:bg-white/10 text-xs font-medium transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Restart
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleAutoPlay}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border",
                  isAutoPlay
                    ? "bg-gold/20 border-gold/40 text-gold"
                    : "border-white/20 text-white/70 hover:text-white hover:bg-white/10"
                )}
              >
                {isAutoPlay ? (
                  <><Pause className="w-3.5 h-3.5" /> Auto Play</>
                ) : (
                  <><Play className="w-3.5 h-3.5" /> Auto Play</>
                )}
              </motion.button>
            </div>
          </motion.div>

          <div className="w-full h-0.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold/30 mt-4 mb-8" />

          {!showCompletion ? (
            <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
              <div className="lg:col-span-3">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentStep}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                    className="premium-card overflow-hidden"
                    style={{ borderTop: `3px solid ${step.color}` }}
                  >
                    <div className="p-6 sm:p-8">
                      <div className="flex items-start gap-5 mb-6">
                        <motion.div
                          key={`circle-${currentStep}`}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="w-16 h-16 rounded-full flex items-center justify-center shrink-0 shadow-lg"
                          style={{ backgroundColor: `${step.color}20` }}
                        >
                          <StepIcon className="w-7 h-7" style={{ color: step.color }} />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <motion.p
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xs font-semibold uppercase tracking-widest mb-1"
                            style={{ color: step.color }}
                          >
                            Step {step.step}
                          </motion.p>
                          <motion.h2
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.15 }}
                            className="text-2xl sm:text-3xl font-bold text-white"
                          >
                            {step.title}
                          </motion.h2>
                          <motion.p
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-white/60 text-sm sm:text-base mt-1"
                          >
                            {step.description}
                          </motion.p>
                        </div>
                      </div>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="text-white/70 text-sm leading-relaxed mb-6 pl-[84px]"
                      >
                        {step.detail}
                      </motion.p>

                      <div className="pl-[84px]">
                        {currentStep === 1 && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="space-y-4"
                          >
                            <motion.div
                              initial={{ x: -20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: 0.5 }}
                              className="glass-card p-4 rounded-xl border-l-4 border-emerald-500 flex items-start gap-3"
                            >
                              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0 relative">
                                <Banknote className="w-5 h-5 text-emerald-400" />
                                <motion.div
                                  className="absolute inset-0 rounded-lg bg-emerald-400/20"
                                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-white">Salary Credited</p>
                                <p className="text-lg font-bold text-emerald-400 mt-0.5">₹95,000</p>
                                <p className="text-xs text-white/50">from Tech Corp Pvt Ltd</p>
                              </div>
                            </motion.div>
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.8 }}
                              className="glass rounded-xl p-4"
                            >
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-white/50">Account Balance</span>
                                <motion.span
                                  className="text-white font-bold"
                                  initial={{ scale: 1 }}
                                  animate={{ scale: [1, 1.1, 1] }}
                                  transition={{ delay: 1, duration: 0.6 }}
                                >
                                  ₹4,82,340
                                </motion.span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-white/50">Previous Balance</span>
                                <span className="text-white/40">₹3,87,340</span>
                              </div>
                            </motion.div>
                          </motion.div>
                        )}

                        {currentStep === 2 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-5"
                          >
                            <div className="flex items-center gap-3">
                              <motion.div
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                className="w-12 h-12 rounded-full bg-sbi/20 flex items-center justify-center"
                              >
                                <Brain className="w-6 h-6 text-sbi" />
                              </motion.div>
                              <div>
                                <p className="text-sm font-semibold text-white">AI Analysis in Progress</p>
                                <p className="text-xs text-white/50">Processing 45+ data points</p>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                                <motion.div
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: step.color }}
                                  initial={{ width: "0%" }}
                                  animate={{ width: `${analyzingProgress}%` }}
                                  transition={{ duration: 0.3 }}
                                />
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-white/50">Analysis</span>
                                <span className="text-white font-mono">{analyzingProgress}%</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {analysisTags.map((tag) => (
                                <motion.span
                                  key={tag}
                                  initial={{ opacity: 0.3, scale: 0.9 }}
                                  animate={{
                                    opacity: approvedTags.includes(tag) ? 1 : 0.3,
                                    scale: approvedTags.includes(tag) ? 1 : 0.9,
                                  }}
                                  transition={{ duration: 0.3 }}
                                  className={cn(
                                    "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
                                    approvedTags.includes(tag)
                                      ? "bg-sbi/20 border-sbi/40 text-sbi"
                                      : "bg-white/5 border-white/10 text-white/40"
                                  )}
                                >
                                  {approvedTags.includes(tag) && <Check className="w-3 h-3" />}
                                  {tag}
                                </motion.span>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {currentStep === 3 && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-5"
                          >
                            <div className="glass-card rounded-xl p-5 border border-gold/20">
                              <div className="flex items-start gap-4">
                                <div className="relative shrink-0">
                                  <ProgressRing progress={24} size={80} strokeWidth={5} color="#F4A900" />
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-sm font-bold text-gold">24%</span>
                                  </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-semibold text-white">Dream Home Down Payment</p>
                                  <p className="text-2xl font-bold text-gold mt-1">₹25L Target</p>
                                  <p className="text-xs text-white/50 mt-1">Goal deadline: June 2028</p>
                                </div>
                              </div>
                            </div>
                            <div className="glass rounded-xl p-4">
                              <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">ETA Comparison</p>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/60">Without LifeTwin</span>
                                  <span className="text-white/40 font-mono">2029</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/60">With LifeTwin</span>
                                  <motion.span
                                    initial={{ scale: 1 }}
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ delay: 0.5, duration: 0.6 }}
                                    className="text-emerald-400 font-bold font-mono"
                                  >
                                    2028
                                  </motion.span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {currentStep === 4 && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-5"
                          >
                            <div className="premium-card rounded-xl p-5 border border-gold/30 bg-gradient-to-br from-gold/5 to-gold/10">
                              <div className="flex items-start gap-3 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-gold/20 flex items-center justify-center">
                                  <Lightbulb className="w-4 h-4 text-gold" />
                                </div>
                                <div>
                                  <p className="text-xs font-semibold text-gold uppercase tracking-wider">AI Recommendation</p>
                                  <p className="text-base font-semibold text-white mt-1">Increase SIP Amount</p>
                                </div>
                              </div>
                              <div className="glass rounded-lg p-4 mb-3">
                                <p className="text-xs text-white/50 mb-1">Current → Recommended</p>
                                <p className="text-lg font-bold text-white">
                                  <span className="text-white/50">₹5,000</span>
                                  <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="mx-2"
                                  >
                                    →
                                  </motion.span>
                                  <motion.span
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.6, type: "spring" }}
                                    className="text-gold"
                                  >
                                    ₹8,000
                                  </motion.span>
                                  <span className="text-white/40 text-xs ml-2">/month</span>
                                </p>
                              </div>
                              <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.8 }}
                                className="flex items-center gap-2 text-sm mb-3"
                              >
                                <Zap className="w-4 h-4 text-gold" />
                                <span className="text-white/80">+₹42,000 extra returns in 5 years</span>
                              </motion.div>
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium"
                              >
                                <CheckCircle className="w-3.5 h-3.5" />
                                Moderate-Aggressive ✓ Suitable
                              </motion.div>
                            </div>
                          </motion.div>
                        )}

                        {currentStep === 5 && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-5"
                          >
                            <div className="glass-card rounded-xl p-5 max-w-sm">
                              <div className="flex items-center gap-2 mb-4">
                                <Smartphone className="w-4 h-4 text-sbi" />
                                <span className="text-xs font-semibold text-sbi uppercase tracking-wider">SBI YONO</span>
                              </div>
                              <p className="text-sm text-white/70 mb-4">
                                LifeTwin recommends increasing your SIP
                              </p>
                              <div className="glass rounded-lg p-3 mb-4">
                                <p className="text-xs text-white/50">SBI Bluechip Fund SIP</p>
                                <p className="text-lg font-bold text-white">₹5,000 → ₹8,000/month</p>
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setShowBiometric(true)}
                                className={cn(
                                  "w-full py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2",
                                  showBiometric
                                    ? "bg-emerald-500 text-white cursor-default"
                                    : "bg-gold text-navy hover:shadow-lg hover:shadow-gold/25"
                                )}
                              >
                                {showBiometric ? (
                                  <><CheckCircle className="w-4 h-4" /> Approved</>
                                ) : (
                                  <><Fingerprint className="w-4 h-4" /> Approve with Biometric</>
                                )}
                              </motion.button>
                              {showBiometric && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  transition={{ duration: 0.3 }}
                                  className="mt-3 flex items-center gap-2 text-xs text-emerald-400"
                                >
                                  <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    className="w-2 h-2 rounded-full bg-emerald-400"
                                  />
                                  Biometric verified • One-tap confirmed
                                </motion.div>
                              )}
                            </div>
                          </motion.div>
                        )}

                        {currentStep === 6 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-5 relative"
                          >
                            {showSparkle && (
                              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                                {Array.from({ length: 12 }).map((_, i) => (
                                  <ConfettiPiece key={i} index={i} />
                                ))}
                              </div>
                            )}
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                              className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto"
                            >
                              <motion.div
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ delay: 0.8, duration: 0.5 }}
                              >
                                <CheckCircle className="w-8 h-8 text-emerald-400" />
                              </motion.div>
                            </motion.div>
                            <div className="text-center">
                              <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="text-lg font-bold text-white"
                              >
                                Investment Executed Successfully
                              </motion.p>
                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.7 }}
                                className="text-sm text-white/60 mt-1"
                              >
                                Transaction ID: SBI-MF-{txnId}
                              </motion.p>
                            </div>
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.9 }}
                              className="glass rounded-xl p-4 max-w-sm mx-auto"
                            >
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-white/50">Fund</span>
                                <span className="text-white">SBI Bluechip Fund</span>
                              </div>
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-white/50">New SIP Amount</span>
                                <span className="text-emerald-400 font-bold">₹8,000/month</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-white/50">Next Debit</span>
                                <span className="text-white">5 July 2026</span>
                              </div>
                            </motion.div>
                          </motion.div>
                        )}

                        {currentStep === 7 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-5"
                          >
                            <div className="relative h-32 flex items-center justify-center">
                              <div className="relative w-48 h-24">
                                <svg className="w-full h-full" viewBox="0 0 200 100">
                                  {[
                                    [20, 20], [50, 20], [80, 20], [110, 20], [140, 20], [170, 20],
                                    [20, 80], [50, 80], [80, 80], [110, 80], [140, 80], [170, 80],
                                    [50, 50], [80, 50], [110, 50], [140, 50],
                                  ].map(([x, y], i) => (
                                    <motion.circle
                                      key={i}
                                      cx={x}
                                      cy={y}
                                      r={4}
                                      fill="#00AEEF"
                                      initial={{ opacity: 0.2 }}
                                      animate={{ opacity: [0.2, 1, 0.2] }}
                                      transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                                    />
                                  ))}
                                  {[
                                    [20, 20, 50, 20], [50, 20, 80, 20], [80, 20, 110, 20], [110, 20, 140, 20], [140, 20, 170, 20],
                                    [20, 80, 50, 80], [50, 80, 80, 80], [80, 80, 110, 80], [110, 80, 140, 80], [140, 80, 170, 80],
                                    [20, 20, 50, 50], [50, 20, 80, 50], [80, 20, 110, 50], [110, 20, 140, 50], [140, 20, 170, 50],
                                    [20, 80, 50, 50], [50, 80, 80, 50], [80, 80, 110, 50], [110, 80, 140, 50], [140, 80, 170, 50],
                                  ].map(([x1, y1, x2, y2], i) => (
                                    <motion.line
                                      key={`l-${i}`}
                                      x1={x1} y1={y1} x2={x2} y2={y2}
                                      stroke="#00AEEF"
                                      strokeWidth={0.5}
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: [0, 0.3, 0] }}
                                      transition={{ duration: 3, delay: i * 0.05, repeat: Infinity }}
                                    />
                                  ))}
                                </svg>
                                <motion.div
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: [0, 1, 0] }}
                                  transition={{ duration: 1.5, repeat: Infinity }}
                                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-sbi/10 flex items-center justify-center"
                                >
                                  <RefreshCw className="w-4 h-4 text-sbi" />
                                </motion.div>
                              </div>
                            </div>
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.5 }}
                              className="glass rounded-xl p-4 max-w-sm mx-auto text-center"
                            >
                              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sbi/10 border border-sbi/30 text-sbi text-xs font-semibold mb-3">
                                <RefreshCw className="w-3.5 h-3.5" />
                                Model Updated
                              </div>
                              <p className="text-sm text-white/80 font-medium">
                                Continuous Learning Loop Complete
                              </p>
                              <p className="text-xs text-white/50 mt-2 leading-relaxed">
                                LifeTwin recorded Ramesh&apos;s decision to increase SIP. Behavioral model updated. Monitoring next cycle for optimization.
                              </p>
                            </motion.div>
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 1.2 }}
                              className="flex items-center justify-center gap-2 text-xs text-white/40"
                            >
                              <Star className="w-3.5 h-3.5 text-gold" />
                              Cycle 1 complete — LifeTwin is now smarter
                            </motion.div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="lg:col-span-2">
                <div className="glass-card p-5 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
                  <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">Journey Flow</p>
                  <div className="space-y-0">
                    {demoSteps.map((s, idx) => {
                      const isCompleted = currentStep > s.step;
                      const isCurrent = currentStep === s.step;
                      const isUpcoming = currentStep < s.step;
                      return (
                        <div key={s.step}>
                          <motion.button
                            onClick={() => goToStep(s.step)}
                            whileHover={{ x: 4 }}
                            className={cn(
                              "w-full flex items-start gap-3 p-3 rounded-xl transition-all text-left group",
                              isCurrent && "bg-white/10",
                              isCompleted && "opacity-80 hover:opacity-100",
                              isUpcoming && "opacity-40 hover:opacity-60"
                            )}
                          >
                            <div className="relative shrink-0 mt-0.5">
                              <motion.div
                                animate={isCurrent ? { scale: [1, 1.15, 1] } : {}}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                className={cn(
                                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all",
                                  isCompleted && "border-emerald-500 bg-emerald-500/20 text-emerald-400",
                                  isCurrent && "border-0 text-white",
                                  isUpcoming && "border-white/20 text-white/30"
                                )}
                                style={isCurrent ? { backgroundColor: s.color, borderColor: s.color } : {}}
                              >
                                {isCompleted ? (
                                  <Check className="w-4 h-4" />
                                ) : (
                                  s.step
                                )}
                              </motion.div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={cn(
                                "text-sm font-semibold transition-colors",
                                isCurrent && "text-white",
                                isCompleted && "text-white/70",
                                isUpcoming && "text-white/30"
                              )}>
                                {s.title}
                              </p>
                              <p className={cn(
                                "text-xs mt-0.5 leading-relaxed",
                                isCurrent ? "text-white/60" : "text-white/30"
                              )}>
                                {s.description}
                              </p>
                            </div>
                          </motion.button>
                          {idx < demoSteps.length - 1 && (
                            <div className="flex justify-center py-0.5">
                              <div className="w-px h-4 bg-white/10" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6"
              >
                <Sparkles className="w-10 h-10 text-emerald-400" />
              </motion.div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-4">
                <CheckCircle className="w-4 h-4" />
                Demo Complete
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                LifeTwin AI is ready for SBI.
              </h2>
              <p className="text-white/50 text-sm sm:text-base mb-10 max-w-lg mx-auto">
                Your AI Financial Twin is production-ready for India&apos;s largest bank
              </p>

              <div className="grid sm:grid-cols-3 gap-4 mb-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="premium-card p-5 text-center"
                >
                  <Brain className="w-6 h-6 text-sbi mx-auto mb-3" />
                  <p className="text-sm font-semibold text-white leading-snug">
                    Persistent AI Financial Twin for every customer
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="premium-card p-5 text-center"
                >
                  <Shield className="w-6 h-6 text-emerald-400 mx-auto mb-3" />
                  <p className="text-sm font-semibold text-white leading-snug">
                    Agentic AI reduces NPA by 0.5%
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="premium-card p-5 text-center"
                >
                  <BarChart3 className="w-6 h-6 text-gold mx-auto mb-3" />
                  <p className="text-sm font-semibold text-white leading-snug">
                    ₹23,000 Cr annual revenue opportunity
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={restart}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold to-gold-light text-navy font-bold text-base shadow-xl shadow-gold/25 hover:shadow-gold/40 transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  Start Demo Again
                </motion.button>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-white/20 text-white font-semibold text-base hover:bg-white/5 transition-all"
                >
                  View Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <SecurityBadges />
              </motion.div>
            </motion.div>
          )}

          {!showCompletion && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center mt-8 gap-4"
            >
              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all",
                    currentStep === 1
                      ? "border-white/10 text-white/20 cursor-not-allowed"
                      : "border-white/20 text-white hover:bg-white/10"
                  )}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-gold to-gold-light text-navy shadow-lg shadow-gold/25 hover:shadow-gold/40 transition-all"
                >
                  {currentStep === totalSteps ? "Complete" : "Next"}
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="flex items-center gap-2">
                {demoSteps.map((s) => (
                  <motion.button
                    key={s.step}
                    onClick={() => goToStep(s.step)}
                    whileHover={{ scale: 1.2 }}
                    className={cn(
                      "w-2.5 h-2.5 rounded-full transition-all",
                      currentStep === s.step
                        ? "bg-gold shadow-lg shadow-gold/40"
                        : currentStep > s.step
                          ? "bg-emerald-500/60"
                          : "bg-white/20"
                    )}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <section className="py-16 bg-gradient-to-b from-white to-gray-50 dark:from-background dark:to-black/50">
        <div className="max-w-4xl mx-auto px-4">
          <QRCodeDisplay />
        </div>
      </section>

      <Footer />

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
        <div className="glass px-4 py-2 rounded-full flex items-center gap-3 text-xs text-white/40">
          <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/60 font-mono text-[10px]">←</kbd> Previous</span>
          <span className="text-white/20">|</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/60 font-mono text-[10px]">→</kbd> Next</span>
          <span className="text-white/20">|</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/60 font-mono text-[10px]">Space</kbd> Auto Play</span>
        </div>
      </div>
    </div>
  );
}
