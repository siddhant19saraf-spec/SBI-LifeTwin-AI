'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Bell, TrendingUp, Target, CreditCard, AlertTriangle, Clock, Calendar, ChevronDown, AlertCircle, Info } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell } from 'recharts'

import FinancialHealthScore from '@/components/FinancialHealthScore'
import SectionHeading from '@/components/SectionHeading'
import StatsCard from '@/components/StatsCard'
import {
  mockTransactions, mockGoals,
  mockEMIs, mockRecommendations, mockFraudAlerts,
  mockSpendingInsights, mockDashboardMetrics
} from '@/lib/mock-data'
import type { DashboardMetrics } from '@/lib/types'

function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
}

const INITIAL_NOW = Date.now()

function ScrollReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' as const }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload) return null
  return (
    <div className="glass px-4 py-3 rounded-xl border border-white/10 shadow-2xl" style={{ background: 'rgba(8, 26, 58, 0.95)', backdropFilter: 'blur(16px)' }}>
      <p className="text-white/50 text-xs mb-1">{label}</p>
      {payload.map((entry: { name: string; value: number; color: string }, i: number) => (
        <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name}: {formatINR(entry.value)}
        </p>
      ))}
    </div>
  )
}

const cashFlowData = [
  { month: 'Jul', income: 82000, expenses: 61000 },
  { month: 'Aug', income: 85000, expenses: 58000 },
  { month: 'Sep', income: 83000, expenses: 64000 },
  { month: 'Oct', income: 92000, expenses: 70000 },
  { month: 'Nov', income: 86000, expenses: 55000 },
  { month: 'Dec', income: 88000, expenses: 70000 },
]

const PIE_COLORS = ['#00AEEF', '#F4A900', '#10B981', '#8B5CF6', '#F97316', '#EF4444']

const healthFactors = [
  { label: 'Income Stability', value: 85, color: 'from-emerald-400 to-emerald-500' },
  { label: 'Savings Rate', value: 70, color: 'from-blue-400 to-blue-500' },
  { label: 'Investment Diversity', value: 55, color: 'from-amber-400 to-amber-500' },
  { label: 'EMI Burden', value: 78, color: 'from-violet-400 to-violet-500' },
  { label: 'Emergency Fund', value: 65, color: 'from-rose-400 to-rose-500' },
]

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const child = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export default function DashboardPage() {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const metrics = mockDashboardMetrics as DashboardMetrics

  const spendingData = mockSpendingInsights.map((s) => ({ ...s, value: s.amount }))
  const transactions = mockTransactions.slice(0, 6)
  const goals = mockGoals.slice(0, 3)
  const emis = mockEMIs.slice(0, 2)
  const recommendations = mockRecommendations.slice(0, 4)
  const fraudAlerts = mockFraudAlerts.slice(0, 3)

  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="space-y-6 md:space-y-8">

      <motion.div variants={child} className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00AEEF] to-[#0095CC] flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-[#00AEEF]/20">
            RK
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              Welcome back,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#33C4F7]">Ramesh Kumar</span>
            </h1>
            <div className="flex items-center gap-3 text-sm text-white/40 mt-1">
              <span className="flex items-center gap-1"><Clock size={14} /> Last login: Today, 09:24 AM</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span className="font-mono">A/C: **** 4582</span>
            </div>
          </div>
          <span className="ml-2 px-3 py-1 rounded-full border border-[#F4A900]/40 bg-[#F4A900]/10 text-[#F4A900] text-[10px] font-bold tracking-widest uppercase">
            Demo Mode
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => { setShowNotifications((p) => !p); setShowProfile(false) }}
              className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200"
            >
              <Bell size={18} className="text-white/70" />
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-lg shadow-rose-500/30">
                3
              </span>
            </button>
            {showNotifications && (
              <div
                className="absolute right-0 mt-2 w-80 rounded-2xl shadow-2xl p-4 z-50 border border-white/10"
                style={{ background: 'rgba(10, 26, 58, 0.97)', backdropFilter: 'blur(20px)' }}
              >
                <p className="text-white/80 font-semibold text-sm mb-3">Notifications</p>
                <div className="space-y-2">
                  {[
                    { title: 'EMI Due in 3 days', desc: 'Your car loan EMI of ₹12,400 is due on Jan 5', time: '2h ago', color: 'text-[#F4A900]' },
                    { title: 'Fraud Alert', desc: 'Unusual login detected from a new device in Mumbai', time: '5h ago', color: 'text-rose-400' },
                    { title: 'Goal Milestone', desc: 'You are 70% towards your Emergency Fund goal!', time: '1d ago', color: 'text-emerald-400' },
                  ].map((n, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between">
                        <p className={`text-sm font-medium ${n.color}`}>{n.title}</p>
                        <span className="text-[10px] text-white/30">{n.time}</span>
                      </div>
                      <p className="text-xs text-white/50 mt-0.5">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="relative">
            <button
              onClick={() => { setShowProfile((p) => !p); setShowNotifications(false) }}
              className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F4A900] to-[#D49100] flex items-center justify-center text-white font-bold text-xs">
                RK
              </div>
              <ChevronDown size={14} className="text-white/50" />
            </button>
            {showProfile && (
              <div
                className="absolute right-0 mt-2 w-56 rounded-2xl shadow-2xl p-3 z-50 border border-white/10"
                style={{ background: 'rgba(10, 26, 58, 0.97)', backdropFilter: 'blur(20px)' }}
              >
                <div className="p-3 border-b border-white/10 mb-2">
                  <p className="text-white font-medium text-sm">Ramesh Kumar</p>
                  <p className="text-white/40 text-xs">ramesh.kumar@email.com</p>
                </div>
                <div className="space-y-1">
                  {['Profile', 'Account Settings', 'Security', 'Help Center'].map((item, i) => (
                    <button key={i} className="w-full text-left px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                      {item}
                    </button>
                  ))}
                </div>
                <div className="border-t border-white/10 mt-2 pt-2">
                  <button className="w-full text-left px-3 py-2 text-sm text-rose-400 hover:bg-white/5 rounded-lg transition-colors">
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <motion.div variants={child} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="glass-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 md:p-6">
          <p className="text-white/50 text-sm font-medium mb-3">Financial Health</p>
          <FinancialHealthScore score={metrics.financialHealthScore} />
        </div>
        <StatsCard
          title="Monthly Cash Flow"
          value={`₹${(metrics.monthlyCashFlow / 1000).toFixed(1)}K`}
          trend="up"
          trendValue="18% vs last month"
          color="emerald"
          icon={TrendingUp}
        />
        <StatsCard
          title="Total Investments"
          value={`₹${(metrics.totalInvestments / 100000).toFixed(1)}L`}
          trend="up"
          trendValue="12% vs last quarter"
          color="amber"
          icon={TrendingUp}
        />
        <StatsCard
          title="Active Alerts"
          value={`${metrics.unreadAlerts}`}
          trend="down"
          trendValue="Requires attention"
          color="rose"
          icon={AlertTriangle}
        />
      </motion.div>

      <ScrollReveal>
        <div className="premium-card rounded-2xl p-6 md:p-8 border border-white/10" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
          <div className="flex items-center justify-between mb-6">
            <SectionHeading title="Financial Health Score" subtitle="Comprehensive assessment of your financial well-being" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col items-center justify-center p-6">
          <FinancialHealthScore score={metrics.financialHealthScore} />
              <p className="text-white/40 text-sm mt-4 text-center max-w-xs">
                {metrics.financialHealthScore >= 70
                  ? 'Your financial health is strong. Keep up the disciplined approach!'
                  : metrics.financialHealthScore >= 50
                  ? 'Moderate position. Focus on the areas below to improve your score.'
                  : 'Your score needs attention. Review the recommendations below.'}
              </p>
            </div>
            <div className="space-y-4">
              {healthFactors.map((factor, idx) => (
                <div key={factor.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-white/70 text-sm">{factor.label}</span>
                    <span className="text-white/90 text-sm font-semibold">{factor.value}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${factor.value}%` }}
                      transition={{ duration: 1, delay: idx * 0.12, ease: 'easeOut' as const }}
                      className={`h-full rounded-full bg-gradient-to-r ${factor.color}`}
                    />
                  </div>
                </div>
              ))}
              <button className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-[#00AEEF] to-[#0095CC] text-white font-medium text-sm hover:shadow-lg hover:shadow-[#00AEEF]/25 transition-all duration-300">
                View Full Report
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          <ScrollReveal>
            <div className="premium-card rounded-2xl p-6 md:p-8 border border-white/10" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
              <div className="flex items-center justify-between mb-6">
                <SectionHeading title="Monthly Cash Flow" subtitle="Income vs Expenses over the last 6 months" />
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-[#00AEEF]" />
                    <span className="text-white/50">Income</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-[#F4A900]" />
                    <span className="text-white/50">Expenses</span>
                  </span>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cashFlowData} barGap={6} barCategoryGap="18%">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} tickFormatter={(v: number) => `${v / 1000}K`} />
                    <Tooltip content={<ChartTooltip />} />
                    <Bar dataKey="income" fill="#00AEEF" radius={[4, 4, 0, 0]} maxBarSize={36} />
                    <Bar dataKey="expenses" fill="#F4A900" radius={[4, 4, 0, 0]} maxBarSize={36} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-white/60 text-sm">Surplus this month</span>
                <span className="text-emerald-400 font-bold text-lg">
                  +{formatINR(cashFlowData[cashFlowData.length - 1].income - cashFlowData[cashFlowData.length - 1].expenses)}
                </span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="premium-card rounded-2xl p-6 md:p-8 border border-white/10" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
              <div className="flex items-center justify-between mb-6">
                <SectionHeading title="Spending Analytics" subtitle="Breakdown of your monthly expenses" />
                <button className="text-[#00AEEF] hover:text-[#33C4F7] text-sm font-medium transition-colors">
                  View All Transactions
                </button>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-48 h-48 flex-shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={spendingData}
                        cx="50%"
                        cy="50%"
                        innerRadius={54}
                        outerRadius={82}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {spendingData.map((_, idx) => (
                          <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                    </RechartsPieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                    <span className="text-white/30 text-xs">Total</span>
                    <span className="text-white font-bold text-lg">₹71,200</span>
                  </div>
                </div>
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                  {spendingData.map((item, idx) => (
                    <div key={item.category} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }} />
                      <span className="text-white/60 text-sm flex-1 truncate">{item.category}</span>
                      <span className="text-white/80 text-sm font-medium tabular-nums">{item.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="premium-card rounded-2xl p-6 md:p-8 border border-white/10 h-full" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
            <div className="flex items-center justify-between mb-5">
              <SectionHeading title="AI Recommendations" subtitle="Personalized for you" />
              <button className="text-[#00AEEF] hover:text-[#33C4F7] text-xs font-medium transition-colors">
                View All
              </button>
            </div>
            <div className="space-y-3">
              {recommendations.map((rec, idx) => {
                const isHigh = rec.priority === 'high'
                const isMedium = rec.priority === 'medium'
                const badgeClass = isHigh
                  ? 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                  : isMedium
                  ? 'bg-[#F4A900]/20 text-[#F4A900] border-[#F4A900]/30'
                  : 'bg-white/5 text-white/40 border-white/10'
                const borderClass = isHigh ? 'border-l-rose-500' : isMedium ? 'border-l-[#F4A900]' : 'border-l-white/10'
                return (
                  <motion.div
                    key={rec.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className={`p-4 rounded-xl bg-white/5 border border-white/10 border-l-4 ${borderClass} hover:bg-white/10 transition-all duration-200 cursor-pointer`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${badgeClass}`}>
                        {rec.priority}
                      </span>
                    </div>
                    <p className="text-white font-medium text-sm">{rec.title}</p>
                    <p className="text-white/50 text-xs mt-1 leading-relaxed">{rec.description}</p>
                    <button className="mt-2 text-xs text-[#00AEEF] hover:text-[#33C4F7] font-medium transition-colors">
                      Take Action →
                    </button>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <ScrollReveal>
          <div className="premium-card rounded-2xl p-6 md:p-8 border border-white/10" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
            <div className="flex items-center justify-between mb-5">
              <SectionHeading title="Goals Tracker" subtitle="Your financial goals progress" />
              <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#00AEEF] to-[#0095CC] text-white text-xs font-medium hover:shadow-lg hover:shadow-[#00AEEF]/25 transition-all duration-300">
                Manage Goals
              </button>
            </div>
            <div className="space-y-5">
              {goals.map((goal, idx) => {
                const pct = Math.min(Math.round((goal.currentAmount / goal.targetAmount) * 100), 100)
                const onTrack = goal.status === 'on_track'
                const daysLeft = Math.max(0, Math.round((new Date(goal.deadline).getTime() - INITIAL_NOW) / (1000 * 60 * 60 * 24)))
                return (
                  <div key={goal.id}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${onTrack ? 'bg-emerald-500/20 text-emerald-400' : 'bg-[#F4A900]/20 text-[#F4A900]'}`}>
                          <Target size={16} />
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{goal.title}</p>
                          <p className="text-white/40 text-xs mt-0.5">
                            {formatINR(goal.currentAmount)} / {formatINR(goal.targetAmount)}
                          </p>
                        </div>
                      </div>
                      <span className={`text-sm font-bold tabular-nums ${onTrack ? 'text-emerald-400' : 'text-[#F4A900]'}`}>
                        {pct}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 1, delay: idx * 0.15, ease: 'easeOut' }}
                        className={`h-full rounded-full ${onTrack ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : 'bg-gradient-to-r from-[#F4A900] to-[#D49100]'}`}
                      />
                    </div>
                    <div className="flex items-center gap-1 mt-1.5">
                      <Calendar size={12} className="text-white/30" />
                      <span className="text-white/30 text-xs">{daysLeft} days remaining</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="premium-card rounded-2xl p-6 md:p-8 border border-white/10" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
            <div className="flex items-center justify-between mb-5">
              <SectionHeading title="EMIs & Loans" subtitle="Your active loan commitments" />
              <button className="text-[#00AEEF] hover:text-[#33C4F7] text-xs font-medium transition-colors">
                View All Loans
              </button>
            </div>
            <div className="space-y-4">
              {emis.map((emi, idx) => {
                const statusBadge: Record<string, string> = {
                  active: 'bg-emerald-500/20 text-emerald-400',
                  overdue: 'bg-rose-500/20 text-rose-400',
                  completed: 'bg-blue-500/20 text-blue-400',
                }
                return (
                  <div key={emi.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                          <CreditCard size={16} />
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{emi.loanType}</p>
                          <p className="text-white/40 text-xs mt-0.5">Monthly: {formatINR(emi.monthlyEMI)}</p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${statusBadge[emi.status] || statusBadge.active}`}>
                        {emi.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div>
                        <p className="text-white/30 text-[10px] uppercase tracking-wider">Principal</p>
                        <p className="text-white/80 text-sm font-medium">{formatINR(emi.principalAmount)}</p>
                      </div>
                      <div>
                        <p className="text-white/30 text-[10px] uppercase tracking-wider">Remaining</p>
                        <p className="text-white/80 text-sm font-medium">{formatINR(emi.remainingAmount)}</p>
                      </div>
                      <div>
                        <p className="text-white/30 text-[10px] uppercase tracking-wider">Next Due</p>
                        <p className="text-[#F4A900] text-sm font-medium">{emi.dueDate}</p>
                      </div>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${emi.progress}%` }}
                        transition={{ duration: 1, delay: idx * 0.15, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-indigo-500"
                      />
                    </div>
                    <p className="text-right text-white/30 text-[10px] mt-1">{emi.progress}% paid</p>
                  </div>
                )
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <div className="premium-card rounded-2xl p-6 md:p-8 border border-white/10" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
          <div className="flex items-center justify-between mb-5">
            <SectionHeading title="Fraud Alerts & Security" subtitle="Recent security notifications" />
            <button className="text-[#00AEEF] hover:text-[#33C4F7] text-xs font-medium transition-colors">
              View All
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.1) transparent' }}>
            {fraudAlerts.map((alert, idx) => {
              const critical = alert.severity === 'critical'
              const warning = alert.severity === 'warning'
              const borderClass = critical ? 'border-l-rose-500' : warning ? 'border-l-[#F4A900]' : 'border-l-blue-500'
              const badgeClass = critical
                ? 'bg-rose-500/20 text-rose-400'
                : warning
                ? 'bg-[#F4A900]/20 text-[#F4A900]'
                : 'bg-blue-500/20 text-blue-400'
              const IconComponent = critical ? AlertTriangle : warning ? AlertCircle : Info
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex-shrink-0 w-72 p-4 rounded-xl bg-white/5 border border-white/10 border-l-4 ${borderClass} ${critical ? 'shadow-[inset_0_0_24px_rgba(239,68,68,0.08)]' : ''}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <IconComponent size={14} className={critical ? 'text-rose-400' : warning ? 'text-[#F4A900]' : 'text-blue-400'} />
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${badgeClass}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-white text-sm font-medium mb-1">{alert.title}</p>
                  <p className="text-white/50 text-xs mb-2 leading-relaxed">{alert.description}</p>
                  <div className="flex items-center gap-1">
                    <Clock size={10} className="text-white/30" />
                    <span className="text-white/30 text-xs">{alert.timestamp}</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="premium-card rounded-2xl p-6 md:p-8 border border-white/10" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
          <div className="flex items-center justify-between mb-5">
            <SectionHeading title="Recent Transactions" subtitle="Your latest account activity" />
            <button className="text-[#00AEEF] hover:text-[#33C4F7] text-xs font-medium transition-colors">
              View All Transactions
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3.5 px-3 text-white/40 text-[11px] font-semibold uppercase tracking-wider">Date</th>
                  <th className="text-left py-3.5 px-3 text-white/40 text-[11px] font-semibold uppercase tracking-wider">Description</th>
                  <th className="text-left py-3.5 px-3 text-white/40 text-[11px] font-semibold uppercase tracking-wider">Category</th>
                  <th className="text-right py-3.5 px-3 text-white/40 text-[11px] font-semibold uppercase tracking-wider">Amount</th>
                  <th className="text-right py-3.5 px-3 text-white/40 text-[11px] font-semibold uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn, idx) => {
                  const isCredit = txn.type === 'credit'
                  const statusBadge: Record<string, string> = {
                    completed: 'bg-emerald-500/20 text-emerald-400',
                    pending: 'bg-[#F4A900]/20 text-[#F4A900]',
                    failed: 'bg-rose-500/20 text-rose-400',
                  }
                  return (
                    <motion.tr
                      key={txn.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className={`border-b border-white/5 hover:bg-white/5 transition-colors ${idx % 2 === 0 ? 'bg-white/[0.02]' : ''}`}
                    >
                      <td className="py-3.5 px-3 text-white/60 text-sm whitespace-nowrap">{txn.date}</td>
                      <td className="py-3.5 px-3 text-white text-sm font-medium">{txn.description}</td>
                      <td className="py-3.5 px-3 text-white/50 text-sm">{txn.category}</td>
                      <td className={`py-3.5 px-3 text-right text-sm font-semibold tabular-nums ${isCredit ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isCredit ? '+' : '-'}{formatINR(txn.amount)}
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${statusBadge[txn.status] || statusBadge.completed}`}>
                          {txn.status}
                        </span>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </ScrollReveal>
    </motion.div>
  )
}
