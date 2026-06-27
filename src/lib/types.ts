export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  accountNumber: string;
  branch: string;
  memberSince: string;
  occupation: string;
  monthlyIncome: number;
}

export interface Transaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  category: string;
  description: string;
  date: string;
  status: "completed" | "pending" | "failed";
}

export interface FinancialGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: "retirement" | "education" | "home" | "travel" | "emergency" | "investment";
  status: "on_track" | "behind" | "completed";
}

export interface Investment {
  id: string;
  name: string;
  type: "mutual_fund" | "fixed_deposit" | "ppf" | "nps" | "stocks";
  amount: number;
  returns: number;
  returnsPercentage: number;
  risk: "low" | "medium" | "high";
}

export interface EMI {
  id: string;
  loanType: string;
  principalAmount: number;
  remainingAmount: number;
  monthlyEMI: number;
  dueDate: string;
  status: "active" | "completed" | "overdue";
  progress: number;
}

export interface AIRecommendation {
  id: string;
  type: "investment" | "saving" | "alert" | "goal" | "insurance";
  title: string;
  description: string;
  impact: string;
  priority: "high" | "medium" | "low";
  timestamp: string;
  actionLabel: string;
}

export interface LifeEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  type: "salary" | "emi" | "goal" | "fraud" | "investment" | "milestone";
  icon: string;
}

export interface FraudAlert {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "warning" | "info";
  timestamp: string;
  status: "unread" | "read" | "resolved";
}

export interface SpendingInsight {
  category: string;
  amount: number;
  percentage: number;
  trend: "up" | "down" | "stable";
  color: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  type: "transaction" | "goal" | "recommendation" | "alert" | "milestone";
  amount?: number;
}

export interface AIChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface DashboardMetrics {
  financialHealthScore: number;
  monthlyCashFlow: number;
  totalSavings: number;
  totalInvestments: number;
  activeEMIs: number;
  activeGoals: number;
  unreadAlerts: number;
}

export interface KPI {
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  color: string;
}
