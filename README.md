# SBI LifeTwin AI — Enterprise Demo Platform

> **Your Persistent AI Financial Twin** — The world's first Agentic AI banking platform built for SBI.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-sbi--lifetwin.vercel.app-00AEEF?style=for-the-badge&logo=vercel)](https://sbi-lifetwin.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-081A3A?style=for-the-badge&logo=github)](https://github.com/siddhant19saraf-spec/SBI-LifeTwin-AI)
[![Built for GFF 2026](https://img.shields.io/badge/Built%20for-GFF%202026-F4A900?style=for-the-badge)](https://globalfintechfest.com)

A production-quality demo website for SBI LifeTwin AI, designed for presentation to SBI executives and GFF 2026 hackathon judges. Built with Next.js 15, TypeScript, Tailwind CSS, and modern fintech UX patterns.

## Live Demo

**https://sbi-lifetwin.vercel.app**

Scan the QR code on the website to experience the demo on your mobile device.

## Features

- **Landing Page** — Premium hero section, features showcase, AI architecture overview, business impact metrics
- **Customer Dashboard** — Financial Health Score (72/100), monthly cash flow chart, spending analytics, goal tracker, EMI monitor, fraud alerts, transaction history
- **AI Financial Twin** — Persistent memory timeline (8+ years), life event detection, AI reasoning engine with explainability, goal planning with progress rings, personalized recommendations
- **Interactive Demo Journey** — 7-step walkthrough (Salary → AI Analysis → Goal Detection → Recommendation → Approval → Execute → Learn) with auto-play, keyboard navigation, per-step live data
- **Admin Analytics** — 8 KPI cards, 4 interactive charts (revenue, adoption, fraud prevention, NPA reduction), digital activation metrics, impact summary
- **AI Chat Assistant** — Floating widget with contextual conversation
- **Security Indicators** — RBI-aligned governance, AES-256 encryption, consent management, audit logs, human approval, explainable AI
- **QR Code Generator** — Downloadable PNG/SVG QR codes for demo sharing

## Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **UI Library** | [shadcn/ui](https://ui.shadcn.com/) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Charts** | [Recharts](https://recharts.org/) |
| **QR Code** | [qrcode](https://github.com/soldair/node-qrcode) |
| **Testing** | [Playwright](https://playwright.dev/) |
| **Deployment** | [Vercel](https://vercel.com/) |
| **Containerization** | Docker |

## Architecture

### 5-Layer Enterprise Architecture

```
SECURITY   → AES-256 · RBI Compliant · Consent Manager · Audit Logs
DATA       → Firebase · Supabase · Vector DB (Memory Store)
BACKEND    → FastAPI · Node.js · Redis · Celery
AI BRAIN   → LangChain · GPT-4/Claude · Reasoning Engine
FRONTEND   → React (YONO) · Flutter · WhatsApp · IVR
```

### Customer Journey Flow

```
Customer → YONO App → LifeTwin AI → AI Agent Engine → Recommendation Engine → Customer Approval → SBI Products
```

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing | Hero, features, architecture, impact, CTA, QR code |
| `/dashboard` | Dashboard | Customer financial dashboard with health score, transactions, goals |
| `/ai-twin` | AI Twin | Persistent memory, timeline, AI reasoning, goal planning |
| `/demo` | Demo Journey | Interactive 7-step Agentic AI loop walkthrough |
| `/admin` | Admin Analytics | Enterprise KPIs, charts, adoption metrics for SBI |

## Screenshots

| Desktop | Mobile |
|---------|--------|
| ![Landing Page](screenshots/landing-page.png) | ![Landing Page Mobile](screenshots/landing-page-mobile.png) |
| ![Dashboard](screenshots/dashboard.png) | ![Dashboard Mobile](screenshots/dashboard-mobile.png) |
| ![AI Twin](screenshots/ai-twin.png) | ![Demo Journey](screenshots/demo-journey.png) |
| ![Admin Analytics](screenshots/admin-analytics.png) | |

## Installation

### Prerequisites

- Node.js 20+
- npm 9+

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

1. **Salary Credited** — ₹95,000 salary credited, LifeTwin detects the event
2. **AI Analysis** — 45+ data points analyzed in real-time
3. **Goal Detection** — Dream Home target identified (₹25L by 2028)
4. **AI Recommendation** — SIP increase from ₹5,000 to ₹8,000/month
5. **Customer Approval** — One-tap confirmation via SBI YONO
6. **Investment Executed** — SIP instruction sent, goal ETA improved by 11 months
7. **Twin Learns** — Model updated, continuous learning loop complete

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
    QRCode.tsx           # QR code generator with download
  lib/
    types.ts            # TypeScript interfaces
    mock-data.ts        # All mock data
screenshots/            # Presentation-ready screenshots
scripts/                # Utility scripts
```

## Deployment

### Vercel (Automatic)

This project is automatically deployed on Vercel:

**Production URL:** https://sbi-lifetwin.vercel.app

### Manual Vercel Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import project in Vercel
3. Deploy

### Docker

```bash
docker build -t sbi-lifetwin .
docker run -p 3000:3000 sbi-lifetwin
```

### GitHub Repository

**https://github.com/siddhant19saraf-spec/SBI-LifeTwin-AI**

## QR Code

A downloadable QR code is available on the landing page and demo page. It links directly to the live production deployment at **https://sbi-lifetwin.vercel.app**.

Download formats: PNG (raster) and SVG (vector).

## Security & Compliance

All visible security indicators are implemented as UI components:

- RBI-aligned governance
- AES-256 encryption
- Consent management
- Audit logs
- Human approval required
- Explainable AI

## Future Scope

- **Backend Integration** — Connect to real AI models (LangChain, GPT-4/Claude)
- **Database** — PostgreSQL/Supabase for persistent user data
- **Authentication** — SBI YONO OAuth integration
- **Real-time Data** — Live banking API integration
- **Mobile App** — React Native / Flutter companion app
- **WhatsApp Bot** — LifeTwin AI via WhatsApp Business API
- **IVR Integration** — Voice-based AI twin for feature phones
- **Multi-language** — 12 Indian languages support

## Team

**Team VAKRATUND** — MGM's JNEC, Chhatrapati Sambhajinagar

- **Siddhant Saraf** — AI Engineer · Full-Stack Developer · Product Designer
  B.Tech Robotics & AI Engineering, MGM's Jawaharlal Nehru Engineering College

---

*Built for Global Fintech Fest 2026 Hackathon — SBI LifeTwin AI*

[![Live Demo](https://img.shields.io/badge/🔗%20Live%20Demo-sbi--lifetwin.vercel.app-00AEEF?style=flat-square)](https://sbi-lifetwin.vercel.app)
[![GitHub](https://img.shields.io/badge/📦%20GitHub-siddhant19saraf--spec%2FSBI--LifeTwin--AI-081A3A?style=flat-square)](https://github.com/siddhant19saraf-spec/SBI-LifeTwin-AI)
[![Email](https://img.shields.io/badge/✉️%20Contact-siddhant.saraf%40jnect.ac.in-F4A900?style=flat-square)](mailto:siddhant.saraf@jnect.ac.in)
