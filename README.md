# SBI LifeTwin AI — Enterprise Demo Platform

> **Your Persistent AI Financial Twin** — The world's first Agentic AI banking platform built for SBI.

A production-quality demo website for SBI LifeTwin AI, designed for presentation to SBI executives and GFF 2026 hackathon judges. Built with Next.js 15, TypeScript, Tailwind CSS, and modern fintech UX patterns.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Library**: [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Theming**: [next-themes](https://github.com/pacocoursey/next-themes)

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing | Hero, features, architecture, impact, CTA |
| `/dashboard` | Dashboard | Customer financial dashboard with health score, transactions, goals |
| `/ai-twin` | AI Twin | Persistent memory, timeline, AI reasoning, goal planning |
| `/demo` | Demo Journey | Interactive 7-step Agentic AI loop walkthrough |
| `/admin` | Admin Analytics | Enterprise KPIs, charts, adoption metrics for SBI |

## Quick Start

### One-Command Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Docker

```bash
docker compose up --build
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Demo Mode

Click **"Launch Demo"** on the landing page or navigate to `/demo` to experience the complete 7-step Agentic AI journey:

1. Salary Credited → AI Analysis → Goal Detection → Recommendation → Customer Approval → Investment Executed → Twin Learns

The demo works entirely offline with mock data — no backend required.

## Design System

- **Navy** (#081A3A) — Primary brand color
- **SBI Blue** (#00AEEF) — Accent / interactive elements
- **Gold** (#F4A900) — Highlights / CTAs
- **Glassmorphism** — Frosted glass cards with backdrop blur
- **Premium spacing** — Generous whitespace, subtle shadows

## Project Structure

```
src/
  app/
    page.tsx            # Landing page
    layout.tsx          # Root layout (fonts, theme)
    dashboard/          # Customer dashboard
    ai-twin/            # AI Twin brain page
    demo/               # Interactive demo journey
    admin/              # Admin analytics dashboard
  components/
    Navbar.tsx           # Global navigation
    Footer.tsx           # Site footer
    ThemeProvider.tsx    # Dark/light mode provider
    AIChatAssistant.tsx  # Floating chat widget
    FinancialHealthScore.tsx  # Circular gauge
    StatsCard.tsx        # Reusable metric card
    SectionHeading.tsx   # Section titles
    SecurityBadges.tsx   # Compliance badges
    DemoBanner.tsx       # Demo mode controls
  lib/
    types.ts            # TypeScript interfaces
    mock-data.ts        # All mock data
```

## Deployment

### Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import project in Vercel
3. Deploy

### Docker

```bash
docker build -t sbi-lifetwin .
docker run -p 3000:3000 sbi-lifetwin
```

## Security & Compliance

All visible security indicators are implemented as UI components:

- RBI-aligned governance
- AES-256 encryption
- Consent management
- Audit logs
- Human approval required
- Explainable AI

## Team

**Team JNEC Robotics** — MGM's JNEC Aurangabad

- Ravin Kumar — Lead AI Engineer
- Aniket Patil — Backend Developer
- Shreya Deshmukh — Frontend & Mobile Lead
- Aditya Joshi — Product & Strategy

---

*Built for GFF 2026 Hackathon — SBI LifeTwin AI*
