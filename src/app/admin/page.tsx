'use client'

import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  Users, Smartphone, Bot, Shield, TrendingUp,
  BarChart3, Star, Target, Download, Calendar, Activity,
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import SectionHeading from "@/components/SectionHeading"
import StatsCard from "@/components/StatsCard"
import SecurityBadges from "@/components/SecurityBadges"
import { mockKPIs } from "@/lib/mock-data"

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  smartphone: Smartphone,
  bot: Bot,
  shield: Shield,
  'trending-up': TrendingUp,
  'chart-bar': BarChart3,
  star: Star,
  target: Target,
}

const revenueData = [
  { month: "Jul '25", revenue: 12000, projected: 12000 },
  { month: "Aug '25", revenue: 13500, projected: 13600 },
  { month: "Sep '25", revenue: 14800, projected: 15000 },
  { month: "Oct '25", revenue: 15200, projected: 15600 },
  { month: "Nov '25", revenue: 16500, projected: 16800 },
  { month: "Dec '25", revenue: 17000, projected: 17400 },
  { month: "Jan '26", revenue: 18000, projected: 18200 },
  { month: "Feb '26", revenue: 18500, projected: 18800 },
  { month: "Mar '26", revenue: 19000, projected: 19400 },
  { month: "Apr '26", revenue: 19500, projected: 20000 },
  { month: "May '26", revenue: 20000, projected: 20600 },
  { month: "Jun '26", revenue: 18000, projected: 21000 },
]

const adoptionData = [
  { quarter: "Q3 '25", activeUsers: 8, newActivation: 2 },
  { quarter: "Q4 '25", activeUsers: 10, newActivation: 3 },
  { quarter: "Q1 '26", activeUsers: 12, newActivation: 4 },
  { quarter: "Q2 '26", activeUsers: 15, newActivation: 5 },
]

const fraudData = [
  { month: "Jul '25", blocked: 120, saved: 800 },
  { month: "Aug '25", blocked: 145, saved: 950 },
  { month: "Sep '25", blocked: 168, saved: 1100 },
  { month: "Oct '25", blocked: 195, saved: 1300 },
  { month: "Nov '25", blocked: 210, saved: 1500 },
  { month: "Dec '25", blocked: 180, saved: 1200 },
  { month: "Jan '26", blocked: 250, saved: 1800 },
  { month: "Feb '26", blocked: 280, saved: 2100 },
  { month: "Mar '26", blocked: 260, saved: 1900 },
  { month: "Apr '26", blocked: 290, saved: 2200 },
  { month: "May '26", blocked: 310, saved: 2500 },
  { month: "Jun '26", blocked: 175, saved: 1200 },
]

const npaData = [
  { quarter: "Q3 '25", before: 3.5, after: 3.2 },
  { quarter: "Q4 '25", before: 3.5, after: 3.0 },
  { quarter: "Q1 '26", before: 3.5, after: 2.9 },
  { quarter: "Q2 '26", before: 3.5, after: 2.8 },
]

const segmentData = [
  { segment: "Salaried", percentage: 78 },
  { segment: "Self-Employed", percentage: 62 },
  { segment: "Students", percentage: 45 },
  { segment: "Retired", percentage: 38 },
  { segment: "Rural", percentage: 28 },
]

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="glass-card px-3 py-2 text-sm shadow-xl border border-white/10">
      <p className="font-semibold text-navy dark:text-white mb-1">{label}</p>
      {payload.map((entry: { name: string; value: number; color: string }, i: number) => (
        <p key={i} className="text-xs" style={{ color: entry.color }}>
          {entry.name}: {typeof entry.value === 'number' ? '₹' + entry.value.toLocaleString('en-IN') : entry.value}
        </p>
      ))}
    </div>
  )
}

export default function AdminPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gradient tracking-tight">
              SBI Admin Analytics
            </h1>
            <p className="text-muted-foreground mt-1 text-sm sm:text-base">
              Enterprise dashboard — SBI LifeTwin AI Performance Metrics
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="glass-card px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              <Calendar className="w-4 h-4 text-sbi" />
              <span>Jun &apos;25 - Jun &apos;26</span>
            </button>
            <button className="glass-card p-2.5 rounded-xl text-muted-foreground hover:text-foreground transition-colors">
              <Download className="w-4 h-4" />
            </button>
            <div className="glass-card px-3 py-2.5 rounded-xl flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-xs font-semibold text-green-600 dark:text-green-400">Live</span>
            </div>
          </div>
        </div>
        <div className="mt-4 h-0.5 rounded-full bg-gradient-to-r from-gold via-gold/50 to-transparent" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, staggerChildren: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {mockKPIs.map((kpi, i) => (
          <StatsCard
            key={i}
            title={kpi.label}
            value={kpi.value}
            icon={iconMap[kpi.icon] || Activity}
            color={kpi.color}
            trend={kpi.change >= 0 ? "up" : "down"}
            trendValue={`${kpi.change}%`}
          />
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-navy dark:text-white mb-1">Revenue Impact</h3>
            <p className="text-xs text-muted-foreground mb-4">Annual run rate vs projected growth in ₹ Cr</p>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={revenueData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00AEEF" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#00AEEF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="projGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F4A900" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#F4A900" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v/1000}K`} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="revenue" name="Revenue Run Rate" stroke="#00AEEF" fill="url(#revGrad)" strokeWidth={2.5} dot={false} />
                <Area type="monotone" dataKey="projected" name="Projected" stroke="#F4A900" fill="url(#projGrad)" strokeWidth={2} strokeDasharray="6 4" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-navy dark:text-white mb-1">Customer Adoption</h3>
            <p className="text-xs text-muted-foreground mb-4">Active users and new activations in Cr</p>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={adoptionData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barSize={36} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} vertical={false} />
                <XAxis dataKey="quarter" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}Cr`} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="activeUsers" name="Active Users" fill="#00AEEF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="newActivation" name="New Activation" fill="#F4A900" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-navy dark:text-white mb-1">Fraud Prevention</h3>
            <p className="text-xs text-muted-foreground mb-4">Attempts blocked and amount saved in ₹ Cr</p>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={fraudData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="fraudRed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fraudGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}`} tickLine={false} axisLine={false} label={{ value: 'Attempts', angle: -90, position: 'insideLeft', style: { fontSize: 11, fill: '#94a3b8' } }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v/1000}K`} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Area yAxisId="left" type="monotone" dataKey="blocked" name="Fraud Attempts Blocked" stroke="#ef4444" fill="url(#fraudRed)" strokeWidth={2} dot={false} />
                <Area yAxisId="right" type="monotone" dataKey="saved" name="Fraud Amount Saved" stroke="#10b981" fill="url(#fraudGreen)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-navy dark:text-white mb-1">NPA Reduction</h3>
            <p className="text-xs text-muted-foreground mb-4">NPA rate before and after LifeTwin AI intervention</p>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={npaData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barSize={36} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} vertical={false} />
                <XAxis dataKey="quarter" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} domain={[0, 4]} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="before" name="Before LifeTwin" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="after" name="After LifeTwin" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SectionHeading
          title="Digital Activation"
          subtitle="Customer engagement metrics across platforms and segments"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 mb-6">
          <StatsCard title="YONO App Users" value="22.5 Cr" icon={Smartphone} color="#00AEEF" trend="up" trendValue="12%" />
          <StatsCard title="LifeTwin AI Activated" value="7.5 Cr" icon={Bot} color="#10b981" trend="up" trendValue="18%" />
          <StatsCard title="AI Interaction Rate" value="64%" icon={Activity} color="#F4A900" trend="up" trendValue="5%" />
        </div>

        <div className="glass-card p-6">
          <h3 className="text-base font-semibold text-navy dark:text-white mb-4">Activation by Customer Segment</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={segmentData} layout="vertical" barSize={22} margin={{ top: 4, right: 20, left: 4, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="segment" width={120} tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
              <Tooltip formatter={(value) => `${value}%`} contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.05)' }} />
              <Bar dataKey="percentage" name="Activation Rate" fill="#00AEEF" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="navy-gradient rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,169,0,0.08),transparent_70%)]" />
        <div className="relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white/90 mb-10">Total Projected Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div>
              <p className="text-4xl md:text-5xl font-bold gold-glow text-gold">₹23,000 Cr</p>
              <p className="text-white/50 mt-2 text-sm">Annual Revenue Impact</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold gold-glow text-gold">15 Cr+</p>
              <p className="text-white/50 mt-2 text-sm">New Digital Users</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold gold-glow text-gold">0.5%</p>
              <p className="text-white/50 mt-2 text-sm">NPA Rate Reduction</p>
            </div>
          </div>
          <p className="text-xs text-white/30 mt-8">Illustrative estimate based on internal adoption assumptions.</p>
          <button className="mt-6 px-8 py-3 rounded-xl bg-gradient-to-r from-gold via-gold to-gold-light text-navy font-bold text-sm hover:shadow-xl hover:shadow-gold/25 transition-all duration-300">
            Download Full Report
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="navy-gradient rounded-2xl p-8 md:p-10 text-center"
      >
        <SecurityBadges />
        <p className="text-white/50 text-sm mt-4">
          RBI-aligned governance • Enterprise-grade security • Consent-first architecture
        </p>
      </motion.div>

    </div>
  )
}
