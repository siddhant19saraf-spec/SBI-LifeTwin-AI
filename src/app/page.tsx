"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Brain, Zap, Bell, Shield, Target, Lightbulb,
  ChevronDown, ArrowRight, Play, Lock, Server,
  Database, CircuitBoard, Monitor, Users, Smartphone,
  TrendingUp, BarChart3, Sparkles,
  User, CheckCircle, RefreshCw,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SecurityBadges from "@/components/SecurityBadges";
import SectionHeading from "@/components/SectionHeading";
import StatsCard from "@/components/StatsCard";
import DemoBanner from "@/components/DemoBanner";
import AIChatAssistant from "@/components/AIChatAssistant";
import QRCodeDisplay from "@/components/QRCode";
import { mockKPIs, mockDashboardMetrics, mockRecommendations, demoSteps } from "@/lib/mock-data";

const kpiIconMap: Record<string, LucideIcon> = {
  users: Users,
  smartphone: Smartphone,
  bot: Brain,
  shield: Shield,
  "trending-up": TrendingUp,
  "chart-bar": BarChart3,
  star: Sparkles,
  target: Target,
};

const features = [
  { icon: Brain, title: "Persistent Memory", description: "Remembers every transaction, conversation, and financial goal" },
  { icon: Zap, title: "Agentic AI", description: "Autonomous recommendations that learn from your behavior" },
  { icon: Bell, title: "Life Event Detection", description: "Detects salary credits, EMIs, and life events in real-time" },
  { icon: Shield, title: "Fraud Prevention", description: "AI detects and blocks suspicious transactions instantly" },
  { icon: Target, title: "Goal Planning", description: "Intelligent goal tracking with personalized roadmaps" },
  { icon: Lightbulb, title: "Explainable AI", description: "Every recommendation comes with a clear rationale" },
];

const architectureLayers = [
  { name: "SECURITY", icon: Lock, description: "Bank-grade security infrastructure", tags: ["AES-256", "RBI Compliant", "SOC 2 Type II", "ISO 27001", "Consent Manager"] },
  { name: "DATA", icon: Database, description: "Unified data & analytics layer", tags: ["Real-time Transactions", "Customer 360", "Market Data", "Risk Models", "KYC"] },
  { name: "BACKEND", icon: Server, description: "Enterprise middleware & orchestration", tags: ["YONO Integration", "Core Banking", "Payment Gateway", "Notification Engine"] },
  { name: "AI BRAIN", icon: CircuitBoard, description: "Agentic AI decision engine", tags: ["LLM Core", "Recommendation Engine", "Anomaly Detection", "Life Event Detector"] },
  { name: "FRONTEND", icon: Monitor, description: "Omnichannel customer experience", tags: ["YONO App", "Web Dashboard", "WhatsApp", "Branch Terminal", "API"] },
];

const journeySteps = [
  { label: "Customer", icon: User },
  { label: "YONO", icon: Smartphone },
  { label: "LifeTwin AI", icon: Brain },
  { label: "Agent Engine", icon: CircuitBoard },
  { label: "Recommendation", icon: Lightbulb },
  { label: "Approval", icon: CheckCircle },
  { label: "SBI Products", icon: Shield },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const kpis = mockKPIs.slice(0, 4);

  return (
    <>
      <Navbar />
      <DemoBanner />

      <main>
        <section ref={heroRef} className="relative min-h-screen navy-gradient overflow-hidden flex items-center pt-16">
          <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-sbi/10 blur-[120px]" />
          <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-gold/10 blur-[100px]" />
          <div className="absolute top-1/3 right-1/3 w-64 h-64 rounded-full bg-sbi/5 blur-[80px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center lg:text-left"
              >
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-sm font-medium mb-8"
                >
                  <Sparkles className="w-4 h-4" />
                  GFF 2026 Hackathon — SBI LifeTwin AI
                </motion.div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
                  <span className="text-gradient">Meet Your AI Financial Twin</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/60 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  The world&apos;s first Persistent AI Financial Twin for every SBI customer. Proactive banking powered by Agentic Intelligence.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold to-gold-light text-navy font-bold text-base shadow-xl shadow-gold/25 hover:shadow-gold/40 transition-all"
                  >
                    Launch Demo <ArrowRight className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-white/20 text-white font-semibold text-base hover:bg-white/5 transition-all"
                  >
                    <Play className="w-4 h-4" />
                    Watch Overview
                  </motion.button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                className="relative"
              >
                <div className="glass-card p-6 sm:p-8 max-w-md mx-auto lg:ml-auto animate-float">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sbi to-blue-400 flex items-center justify-center">
                        <Brain className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">LifeTwin AI</p>
                        <p className="text-xs text-muted-foreground">Active • Real-time</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                      Live
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-sbi/5 to-blue-500/5 border border-sbi/10">
                      <span className="text-sm text-muted-foreground">Financial Health Score</span>
                      <span className="text-2xl font-bold text-sbi">{mockDashboardMetrics.financialHealthScore}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Monthly Surplus</span>
                      <span className="font-semibold text-foreground">₹{mockDashboardMetrics.monthlyCashFlow.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="border-t border-gray-100 dark:border-white/10 pt-4 space-y-3">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">AI Recommendations</p>
                      {mockRecommendations.slice(0, 3).map((rec) => (
                        <div key={rec.id} className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-sbi/10 flex items-center justify-center shrink-0 mt-0.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-sbi" />
                          </div>
                          <p className="text-xs text-foreground/80 leading-relaxed">{rec.title}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-xs text-white/30 font-medium">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5 text-white/30" />
            </motion.div>
          </motion.div>
        </section>

        <section className="py-8 border-b border-gray-100 dark:border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SecurityBadges />
          </div>
        </section>

        <section id="features" className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                title="Everything You Need"
                subtitle="AI-powered financial intelligence at your fingertips"
                align="center"
              />
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{
                initial: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
              }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={{
                    initial: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                  }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="glass-card p-6 group cursor-default"
                >
                  <div className="w-12 h-12 rounded-xl bg-sbi/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-sbi" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="how-it-works" className="py-20 sm:py-28 relative">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,174,239,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,174,239,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                title="How LifeTwin Works"
                subtitle="The Agentic AI Loop in action"
                align="center"
              />
            </motion.div>

            <div className="relative mt-16">
              <div className="hidden lg:block absolute top-16 left-[calc(14.28%+20px)] right-[calc(14.28%+20px)] h-px">
                <div className="w-full h-full bg-gradient-to-r from-sbi/20 via-gold/20 to-sbi/20 relative">
                  <motion.div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-sbi to-gold"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                </div>
              </div>

              <div className="grid lg:grid-cols-7 gap-8 lg:gap-4">
                {demoSteps.slice(0, 7).map((step, idx) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15, duration: 0.5 }}
                    className="flex flex-col items-center text-center relative"
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 relative z-10 shadow-lg"
                      style={{ backgroundColor: `${step.color}20`, borderColor: `${step.color}40`, borderWidth: 1 }}
                    >
                      <span className="text-lg font-bold" style={{ color: step.color }}>{step.step}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-foreground mb-1.5">{step.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed max-w-[180px]">{step.description}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="mt-12 text-center"
              >
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-sbi/5 to-gold/5 border border-sbi/10">
                  <RefreshCw className="w-5 h-5 text-sbi" />
                  <span className="text-sm font-medium text-foreground">Continuous Learning Loop — Every interaction makes LifeTwin smarter</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="architecture" className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                title="Enterprise Architecture"
                subtitle="Built for India's largest bank"
                align="center"
              />
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-16 mt-16">
              <div className="space-y-0">
                {architectureLayers.map((layer, idx) => (
                  <motion.div
                    key={layer.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15, duration: 0.5 }}
                  >
                    <div className="glass-card p-5 border-l-4" style={{ borderLeftColor: idx === 3 ? '#F4A900' : '#00AEEF' }}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-sbi/10 flex items-center justify-center">
                            <layer.icon className="w-5 h-5 text-sbi" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">{layer.name}</p>
                            <p className="text-xs text-muted-foreground">{layer.description}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 ml-[52px]">
                        {layer.tags.map((tag) => (
                          <span key={tag} className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium bg-gray-100 dark:bg-white/5 text-muted-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    {idx < architectureLayers.length - 1 && (
                      <div className="flex justify-center py-2">
                        <ChevronDown className="w-4 h-4 text-muted-foreground/40" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="flex flex-col justify-center"
              >
                <div className="glass-card p-8">
                  <h3 className="text-lg font-semibold text-foreground mb-6">Customer Journey Flow</h3>
                  <div className="space-y-3">
                    {journeySteps.map((step, idx) => (
                      <motion.div
                        key={step.label}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + idx * 0.1, duration: 0.4 }}
                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-sbi/10 flex items-center justify-center shrink-0">
                          <step.icon className="w-4 h-4 text-sbi" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground">{step.label}</p>
                        </div>
                        {idx < journeySteps.length - 1 && (
                          <ArrowRight className="w-4 h-4 text-muted-foreground/30 shrink-0" />
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <SecurityBadges />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-28 bg-gray-50/50 dark:bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                title="The Numbers Speak"
                subtitle="India's largest Agentic AI banking opportunity"
                align="center"
              />
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{
                initial: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
              }}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
            >
              {kpis.map((kpi) => {
                const Icon = kpiIconMap[kpi.icon] || Sparkles;
                return (
                  <StatsCard
                    key={kpi.label}
                    title={kpi.label}
                    value={kpi.value}
                    icon={Icon}
                    trend={kpi.change >= 0 ? "up" : "down"}
                    trendValue={`${kpi.change >= 0 ? '+' : ''}${kpi.change}%`}
                    color={kpi.color}
                  />
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-10"
            >
              <div className="premium-card p-8 text-center bg-gradient-to-br from-gold/5 to-gold/10 border-gold/20">
                <p className="text-3xl sm:text-4xl font-bold text-navy dark:text-white mb-2">
                  ₹23,000 Cr
                </p>
                <p className="text-lg font-semibold text-gold mb-1">Combined Annual Impact</p>
                <p className="text-xs text-muted-foreground">Illustrative estimate based on internal adoption assumptions.</p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 sm:py-28 navy-gradient relative overflow-hidden">
          <div className="absolute top-0 -right-32 w-96 h-96 rounded-full bg-sbi/5 blur-[120px]" />
          <div className="absolute bottom-0 -left-32 w-80 h-80 rounded-full bg-gold/5 blur-[100px]" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                  Ready for the Future of Banking?
                </h2>
                <p className="text-lg text-white/60 leading-relaxed mb-10 max-w-lg">
                  SBI LifeTwin AI is ready to pilot inside YONO. 30-day prototype. Enterprise-grade security. RBI-aligned.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold to-gold-light text-navy font-bold text-base shadow-xl shadow-gold/25 hover:shadow-gold/40 transition-all"
                  >
                    Launch Demo <ArrowRight className="w-4 h-4" />
                  </motion.button>
                  <motion.a
                    href="/dashboard"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-white/20 text-white font-semibold text-base hover:bg-white/5 transition-all"
                  >
                    View Dashboard <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="hidden lg:flex justify-center"
              >
                <div className="relative w-80 h-80">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sbi/10 to-gold/10 blur-3xl" />
                  <div className="absolute inset-8 rounded-full border border-white/10 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <Brain className="w-16 h-16 text-sbi mx-auto mb-4" />
                      <p className="text-white/40 text-sm">AI Financial Twin</p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 w-20 h-20 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center animate-float">
                    <Sparkles className="w-8 h-8 text-gold" />
                  </div>
                  <div className="absolute bottom-8 left-4 w-16 h-16 rounded-xl bg-sbi/10 border border-sbi/20 flex items-center justify-center animate-float" style={{ animationDelay: "1s" }}>
                    <Shield className="w-6 h-6 text-sbi" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <section className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-background dark:to-black/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white mb-4">
              Share the Experience
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Scan the QR code to explore SBI LifeTwin AI on your mobile device
            </p>
          </div>
          <QRCodeDisplay />
        </div>
      </section>

      <Footer />
      <AIChatAssistant />
    </>
  );
}
