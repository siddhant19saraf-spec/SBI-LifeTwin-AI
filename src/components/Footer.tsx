"use client";

import Link from "next/link";
import { Brain, GitBranch } from "lucide-react";

const productLinks = [
  { href: "#features", label: "Features" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/ai-twin", label: "AI Twin" },
  { href: "/demo", label: "Demo" },
];

const companyLinks = [
  { href: "#about", label: "About" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
  { href: "https://github.com", label: "GitHub" },
];

const legalLinks = [
  { href: "#privacy", label: "Privacy" },
  { href: "#terms", label: "Terms" },
  { href: "#rbi", label: "RBI Compliance" },
  { href: "#security", label: "Security" },
];

export function Footer() {
  return (
    <footer className="navy-gradient border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sbi to-blue-400 flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">SBI LifeTwin AI</span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed">
              Your Persistent AI Financial Twin
            </p>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-white/60 border border-white/10">
                RBI Compliant
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-white/60 border border-white/10">
                ISO 27001
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-white/60 border border-white/10">
                SOC 2
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">
              Product
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-sbi transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("http") ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/50 hover:text-sbi transition-colors inline-flex items-center gap-1"
                    >
                      {link.label === "GitHub" && <GitBranch className="w-3.5 h-3.5" />}
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-sbi transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-sbi transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40">
              &copy; {new Date().getFullYear()} SBI LifeTwin AI. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-white/40">
              <span>GFF 2026 Hackathon</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>RBI-aligned governance</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
