"use client";

import {
  Shield,
  Lock,
  CheckCircle,
  ScrollText,
  UserCheck,
  Lightbulb,
} from "lucide-react";

const badges = [
  { icon: Shield, label: "RBI-Aligned Governance" },
  { icon: Lock, label: "AES-256 Encryption" },
  { icon: CheckCircle, label: "Consent Management" },
  { icon: ScrollText, label: "Audit Logs" },
  { icon: UserCheck, label: "Human Approval Required" },
  { icon: Lightbulb, label: "Explainable AI" },
];

export function SecurityBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {badges.map((badge) => {
        const Icon = badge.icon;
        return (
          <span
            key={badge.label}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 backdrop-blur-sm border border-white/10 text-white/70 hover:bg-white/20 hover:text-white transition-all"
          >
            <Icon className="w-3.5 h-3.5 text-sbi" />
            {badge.label}
          </span>
        );
      })}
    </div>
  );
}
export default SecurityBadges;
