# xsparks.ai — Agentic Sales Intelligence Platform

> Demo build of the xsparks.ai prospect scoring and trigger detection dashboard.

## What is this?

An interactive demo of the xsparks.ai Agentic Sales Intelligence Platform — built to showcase how AI consulting firms can systematically detect, score, and convert high-value prospects in the professional services industry.

### Features

| Tab | Description |
|-----|-------------|
| **Pipeline** | Ranked prospect table with CRS scoring, sortable by multiple dimensions. Click any row for full detail. |
| **Trigger Feed** | Real-time event stream — PE acquisitions, leadership changes, competitive moves, hiring signals. |
| **ROI Calculator** | Interactive calculator with 12-month value ramp projections. |
| **Scoring Model** | Full CRS calculator with ICP Fit scoring and Trigger Intensity with time-decay. |
| **Outreach** | Trigger-specific email templates with timing guidance. |
| **Weekly Plan** | Operating rhythm — 2.5 hrs/week across 50 accounts, broken by daily tasks. |
| **Analytics** | CRS distribution, status breakdown, industry concentration, tier × temperature matrix. |

### Scoring Model

```
CRS = (ICP Fit Score × Trigger Intensity Score) / 25
```

- **ICP Fit (0–50):** Industry tier, revenue, ownership, tech maturity, headcount, offices, buyer access
- **Trigger Intensity (0–50):** 10 trigger types with base points and time-decay half-lives
- **CRS Actions:** 80+ Red Hot → 60–79 Hot → 40–59 Warm → 20–39 Developing → <20 Monitor

## Getting Started

### Local Development

```bash
npm install
npm run dev
```

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

Includes a GitHub Actions workflow — auto-deploys on push to `main`.

1. Repo → Settings → Pages → Source: "GitHub Actions"
2. Push to `main`

## Tech Stack

React 19 · Vite · Recharts · CSS Variables

## Target Industries

1. **Tier 1:** Accounting & Audit, Legal Services
2. **Tier 2:** Management Consulting, Staffing & Recruitment, Marketing & Advertising
3. **Tier 3:** Financial Advisory, Insurance, IT Services / MSPs

---

**Built by [xsparks.ai](https://xsparks.ai)**
