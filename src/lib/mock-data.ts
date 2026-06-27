import { Customer, Transaction, FinancialGoal, Investment, EMI, AIRecommendation, LifeEvent, FraudAlert, SpendingInsight, TimelineEvent, DashboardMetrics, KPI } from "./types";

export const mockCustomer: Customer = {
  id: "CUST001",
  name: "Ramesh Kumar",
  email: "ramesh.kumar@sbi.co.in",
  phone: "+91 98765 43210",
  avatar: "RK",
  accountNumber: "SBIN 0011 2345 6789",
  branch: "SBI Main Branch, Mumbai",
  memberSince: "2018",
  occupation: "Software Engineer",
  monthlyIncome: 95000,
};

export const mockTransactions: Transaction[] = [
  { id: "T1", type: "credit", amount: 95000, category: "Salary", description: "Monthly salary credit - Tech Corp Pvt Ltd", date: "2026-06-01", status: "completed" },
  { id: "T2", type: "debit", amount: 25000, category: "EMI", description: "Home Loan EMI - June", date: "2026-06-03", status: "completed" },
  { id: "T3", type: "debit", amount: 5000, category: "Investment", description: "SIP - SBI Bluechip Fund", date: "2026-06-05", status: "completed" },
  { id: "T4", type: "debit", amount: 3000, category: "Investment", description: "SIP - SBI Equity Hybrid Fund", date: "2026-06-05", status: "completed" },
  { id: "T5", type: "debit", amount: 8500, category: "Insurance", description: "SBI Life Insurance Premium", date: "2026-06-10", status: "completed" },
  { id: "T6", type: "debit", amount: 12000, category: "Rent", description: "Monthly Rent - Andheri East", date: "2026-06-01", status: "completed" },
  { id: "T7", type: "debit", amount: 4500, category: "Utilities", description: "Electricity + Internet Bill", date: "2026-06-12", status: "completed" },
  { id: "T8", type: "debit", amount: 3200, category: "Groceries", description: "Weekly groceries - BigBasket", date: "2026-06-13", status: "completed" },
  { id: "T9", type: "debit", amount: 2000, category: "Transport", description: "Metro card recharge + fuel", date: "2026-06-15", status: "completed" },
  { id: "T10", type: "credit", amount: 15000, category: "Freelance", description: "Freelance project payment", date: "2026-06-18", status: "pending" },
  { id: "T11", type: "debit", amount: 1500, category: "Entertainment", description: "Netflix + Spotify subscription", date: "2026-06-20", status: "completed" },
  { id: "T12", type: "debit", amount: 6000, category: "Dining", description: "Restaurant & dining out", date: "2026-06-22", status: "completed" },
];

export const mockGoals: FinancialGoal[] = [
  { id: "G1", title: "Emergency Fund", targetAmount: 300000, currentAmount: 180000, deadline: "2026-12-31", category: "emergency", status: "on_track" },
  { id: "G2", title: "Dream Home Down Payment", targetAmount: 2500000, currentAmount: 600000, deadline: "2028-06-30", category: "home", status: "on_track" },
  { id: "G3", title: "Retirement Corpus", targetAmount: 5000000, currentAmount: 1200000, deadline: "2045-12-31", category: "retirement", status: "behind" },
  { id: "G4", title: "Europe Vacation", targetAmount: 500000, currentAmount: 150000, deadline: "2027-03-31", category: "travel", status: "on_track" },
  { id: "G5", title: "Child Education Fund", targetAmount: 1500000, currentAmount: 400000, deadline: "2032-06-30", category: "education", status: "on_track" },
];

export const mockInvestments: Investment[] = [
  { id: "I1", name: "SBI Bluechip Fund", type: "mutual_fund", amount: 250000, returns: 42500, returnsPercentage: 17, risk: "medium" },
  { id: "I2", name: "SBI Equity Hybrid Fund", type: "mutual_fund", amount: 150000, returns: 19500, returnsPercentage: 13, risk: "medium" },
  { id: "I3", name: "SBI Fixed Deposit", type: "fixed_deposit", amount: 500000, returns: 35000, returnsPercentage: 7, risk: "low" },
  { id: "I4", name: "Public Provident Fund", type: "ppf", amount: 300000, returns: 21000, returnsPercentage: 7.1, risk: "low" },
  { id: "I5", name: "National Pension System", type: "nps", amount: 200000, returns: 28000, returnsPercentage: 14, risk: "medium" },
];

export const mockEMIs: EMI[] = [
  { id: "E1", loanType: "Home Loan", principalAmount: 4500000, remainingAmount: 3850000, monthlyEMI: 25000, dueDate: "2026-07-03", status: "active", progress: 14.4 },
  { id: "E2", loanType: "Car Loan", principalAmount: 800000, remainingAmount: 320000, monthlyEMI: 15000, dueDate: "2026-07-12", status: "active", progress: 60 },
  { id: "E3", loanType: "Education Loan", principalAmount: 600000, remainingAmount: 0, monthlyEMI: 0, dueDate: "2024-03-15", status: "completed", progress: 100 },
];

export const mockRecommendations: AIRecommendation[] = [
  { id: "R1", type: "investment", title: "Increase SIP Amount", description: "You have a surplus of ₹8,000/month. Increase SBI Bluechip SIP by ₹3,000 to reach your dream home goal 1 year earlier.", impact: "+₹42,000 extra returns in 5 years", priority: "high", timestamp: "2026-06-25T09:00:00", actionLabel: "Increase SIP" },
  { id: "R2", type: "saving", title: "Emergency Fund Shortfall", description: "Your emergency fund covers only 4 months. Target 6 months (₹1,80,000). Set up auto-debit of ₹5,000/month.", impact: "Financial security for 6 months", priority: "high", timestamp: "2026-06-24T14:30:00", actionLabel: "Set Up Auto-debit" },
  { id: "R3", type: "alert", title: "Unusual Transaction Detected", description: "A transaction of ₹45,000 was attempted from a new device in Bangalore. This doesn't match your spending pattern.", impact: "Potential fraud prevented", priority: "high", timestamp: "2026-06-24T10:15:00", actionLabel: "Review Activity" },
  { id: "R4", type: "goal", title: "Retirement Goal Behind Schedule", description: "Your retirement corpus is tracking at 60% of target. Consider increasing NPS contribution by ₹2,000/month.", impact: "₹1.2 Cr additional retirement corpus", priority: "medium", timestamp: "2026-06-23T16:00:00", actionLabel: "Adjust NPS" },
  { id: "R5", type: "insurance", title: "Term Insurance Gap", description: "You have dependents but only ₹10L coverage. SBI recommends ₹1Cr term cover for just ₹500/month.", impact: "Family financial protection", priority: "medium", timestamp: "2026-06-22T11:45:00", actionLabel: "Get Quote" },
  { id: "R6", type: "investment", title: "Tax-Saving Opportunity", description: "You have ₹50,000 remaining under Section 80C. Invest in ELSS before March 31 to save ₹15,000 in taxes.", impact: "₹15,000 tax savings", priority: "low", timestamp: "2026-06-20T08:00:00", actionLabel: "Invest Now" },
];

export const mockLifeEvents: LifeEvent[] = [
  { id: "LE1", title: "Salary Credited", description: "₹95,000 credited from Tech Corp Pvt Ltd", date: "2026-06-01", type: "salary", icon: "banknote" },
  { id: "LE2", title: "EMI Payment", description: "Home Loan EMI ₹25,000 debited", date: "2026-06-03", type: "emi", icon: "home" },
  { id: "LE3", title: "Investment Executed", description: "SIP ₹5,000 in SBI Bluechip Fund", date: "2026-06-05", type: "investment", icon: "trending-up" },
  { id: "LE4", title: "Fraud Alert Blocked", description: "Suspicious transaction prevented in real-time", date: "2026-06-24", type: "fraud", icon: "shield" },
  { id: "LE5", title: "Goal Milestone", description: "Emergency Fund crossed 60% of ₹3L target", date: "2026-06-20", type: "milestone", icon: "flag" },
  { id: "LE6", title: "Insurance Premium", description: "SBI Life Insurance ₹8,500 paid", date: "2026-06-10", type: "investment", icon: "heart" },
];

export const mockFraudAlerts: FraudAlert[] = [
  { id: "FA1", title: "New Device Login Attempt", description: "Login attempt from Chrome on Windows 11, Bangalore. IP: 203.45.12.89", severity: "critical", timestamp: "2026-06-24T10:15:00", status: "unread" },
  { id: "FA2", title: "Large Transaction Alert", description: "₹45,000 attempted transaction exceeds your daily limit of ₹25,000", severity: "warning", timestamp: "2026-06-24T10:14:00", status: "unread" },
  { id: "FA3", title: "New Beneficiary Added", description: "A new beneficiary 'SecureInvest Ltd' was added to your account", severity: "info", timestamp: "2026-06-23T15:30:00", status: "read" },
  { id: "FA4", title: "Password Changed", description: "Your SBI YONO password was changed successfully", severity: "info", timestamp: "2026-06-20T09:00:00", status: "resolved" },
];

export const mockSpendingInsights: SpendingInsight[] = [
  { category: "EMI & Loans", amount: 25000, percentage: 35, trend: "stable", color: "#00AEEF" },
  { category: "Rent", amount: 12000, percentage: 17, trend: "stable", color: "#081A3A" },
  { category: "Investments", amount: 8000, percentage: 11, trend: "up", color: "#F4A900" },
  { category: "Utilities", amount: 4500, percentage: 6, trend: "stable", color: "#10b981" },
  { category: "Groceries & Dining", amount: 6200, percentage: 9, trend: "up", color: "#f59e0b" },
  { category: "Insurance", amount: 8500, percentage: 12, trend: "stable", color: "#8b5cf6" },
  { category: "Transport", amount: 2000, percentage: 3, trend: "down", color: "#ef4444" },
  { category: "Entertainment", amount: 1500, percentage: 2, trend: "stable", color: "#ec4899" },
  { category: "Other", amount: 3500, percentage: 5, trend: "stable", color: "#94a3b8" },
];

export const mockTimeline: TimelineEvent[] = [
  { id: "TL1", title: "Account Opened", description: "Joined SBI - Main Branch Mumbai", date: "2018-04-01", type: "milestone" },
  { id: "TL2", title: "First Salary Credited", description: "₹65,000 - First job at Tech Corp", date: "2018-07-01", type: "milestone", amount: 65000 },
  { id: "TL3", title: "Home Loan Approved", description: "₹45L home loan sanctioned for Andheri apartment", date: "2022-03-15", type: "milestone", amount: 4500000 },
  { id: "TL4", title: "Started SIP Investments", description: "SBI Bluechip Fund - ₹3,000/month", date: "2022-04-05", type: "recommendation", amount: 3000 },
  { id: "TL5", title: "Car Loan", description: "₹8L car loan for Honda City", date: "2023-08-01", type: "transaction", amount: 800000 },
  { id: "TL6", title: "Goal: Emergency Fund Created", description: "Target ₹3L - Currently ₹1.8L", date: "2024-01-01", type: "goal" },
  { id: "TL7", title: "Salary Hike", description: "Promoted - Salary increased to ₹95,000", date: "2025-06-01", type: "milestone", amount: 95000 },
  { id: "TL8", title: "Fraud Attempt Blocked", description: "AI detected unusual transaction, blocked in real-time", date: "2026-06-24", type: "alert" },
  { id: "TL9", title: "LifeTwin AI Activated", description: "Persistent AI Financial Twin enabled", date: "2026-06-01", type: "milestone" },
];

export const mockChatHistory: { role: "user" | "assistant"; content: string }[] = [
  { role: "assistant", content: "Hello Ramesh! I'm your AI Financial Twin. I've been monitoring your account and have some insights for you. Would you like to hear them?" },
  { role: "user", content: "Yes, what do you have for me?" },
  { role: "assistant", content: "Great! Here's what I've found:\n\n1. **Surplus Alert**: You have ₹8,000 unutilized monthly. An increased SIP of ₹3,000 in SBI Bluechip Fund could generate **₹42,000 extra** in 5 years.\n\n2. **Emergency Fund**: Currently at ₹1.8L (60% of ₹3L target). I recommend ₹5,000/month auto-debit to reach 6-month coverage by December.\n\n3. **Fraud Prevention**: I blocked a suspicious ₹45,000 transaction yesterday from an unknown device." },
  { role: "user", content: "Increase the SIP by ₹3,000" },
  { role: "assistant", content: "✅ **Done!** Your SBI Bluechip Fund SIP has been increased from ₹5,000 to ₹8,000/month, effective next cycle.\n\nEstimated impact: +₹42,000 additional returns over 5 years.\n\nDream Home goal ETA improved by 11 months." },
];

export const mockDashboardMetrics: DashboardMetrics = {
  financialHealthScore: 72,
  monthlyCashFlow: 18000,
  totalSavings: 480000,
  totalInvestments: 1400000,
  activeEMIs: 2,
  activeGoals: 5,
  unreadAlerts: 2,
};

export const mockKPIs: KPI[] = [
  { label: "Total Customers", value: "50 Cr+", change: 12, changeLabel: "vs last quarter", icon: "users", color: "#00AEEF" },
  { label: "Digital Activation", value: "32%", change: 8, changeLabel: "vs last quarter", icon: "smartphone", color: "#10b981" },
  { label: "AI Recommendations", value: "2.4 Cr", change: 45, changeLabel: "monthly active", icon: "bot", color: "#F4A900" },
  { label: "Fraud Blocked", value: "₹1,200 Cr", change: 28, changeLabel: "YTD savings", icon: "shield", color: "#ef4444" },
  { label: "Revenue Impact", value: "₹18,000 Cr", change: 22, changeLabel: "annual run rate", icon: "trending-up", color: "#8b5cf6" },
  { label: "NPA Reduction", value: "₹5,000 Cr", change: 15, changeLabel: "annual savings", icon: "chart-bar", color: "#081A3A" },
  { label: "Customer Satisfaction", value: "4.8/5", change: 6, changeLabel: "NPS score", icon: "star", color: "#f59e0b" },
  { label: "Goals Tracked", value: "15 Cr+", change: 35, changeLabel: "active goals", icon: "target", color: "#ec4899" },
];

export const demoSteps = [
  { step: 1, title: "Salary Credited", description: "₹95,000 salary credited from Tech Corp Pvt Ltd", icon: "banknote", color: "#10b981", detail: "LifeTwin detects the salary credit event and begins analyzing the customer's financial position. It checks current balances, upcoming bills, investment schedules, and goal progress." },
  { step: 2, title: "AI Analysis", description: "LifeTwin analyzes cash flow, goals, and opportunities", icon: "brain", color: "#00AEEF", detail: "The AI Twin processes 45+ data points: income pattern, spending habits, EMI schedule, goal trajectory, risk profile, and market conditions. It identifies a ₹8,000 monthly surplus." },
  { step: 3, title: "Goal Detection", description: "Dream Home target identified — ₹25L needed by 2028", icon: "target", color: "#F4A900", detail: "LifeTwin maps the surplus against active goals. The 'Dream Home Down Payment' goal is 24% complete. With current savings rate, completion ETA is June 2029 — 1 year behind target." },
  { step: 4, title: "AI Recommendation", description: "Increase SBI Bluechip SIP by ₹3,000/month", icon: "lightbulb", color: "#8b5cf6", detail: "Based on risk profile (moderate-aggressive), market conditions, and goal timeline, LifeTwin recommends: Increase SBI Bluechip Fund SIP from ₹5,000 to ₹8,000/month. Estimated impact: Goal completion accelerated by 11 months." },
  { step: 5, title: "Customer Approval", description: "Ramesh approves — one tap confirmation", icon: "check-circle", color: "#10b981", detail: "The recommendation is presented via SBI YONO with full explainability: 'Why this recommendation', 'Impact on your goal', 'Risk assessment', 'Alternative options'. Ramesh approves with one tap." },
  { step: 6, title: "Investment Executed", description: "SIP increased — ₹8,000/month effective next cycle", icon: "trending-up", color: "#00AEEF", detail: "The SIP instruction is sent to the SBI Mutual Fund system. Confirmation is logged with: Transaction ID, Amount, Fund details, Next debit date. LifeTwin updates goal projection." },
  { step: 7, title: "Twin Learns", description: "LifeTwin updates its model based on the outcome", icon: "refresh-cw", color: "#F4A900", detail: "The AI Twin records the decision, updates its behavioral model, and monitors for the next cycle. This creates a continuous learning loop — each interaction makes LifeTwin smarter." },
];
