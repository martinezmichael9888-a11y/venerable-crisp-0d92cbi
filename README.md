# Profit Pulse

An AI-powered business automation dashboard for managing multi-platform ad campaigns, products, and earnings. Connected to a Base44 backend for persistent data storage.

## What it does

- **Dashboard** — overview of total revenue, active campaigns, products, and wallet balance
- **Businesses** — create and manage business profiles with industry/status tagging
- **Campaigns** — track ad campaigns across TikTok, Facebook, Instagram, Google Ads, and more with performance metrics (impressions, clicks, conversions, ROAS)
- **Products** — product catalog linked to businesses, with sales and revenue tracking
- **Automation Engine** — simulate AI-driven campaign optimization that updates campaign stats and logs results
- **Wallet** — track deposits, withdrawals, and fees with balance calculation

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (SSR React) |
| Routing | TanStack Router v1 (file-based) |
| Data Fetching | TanStack Query v5 |
| Backend | Base44 SDK (REST entities API) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Deployment | Netlify |

## Running locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`. For Netlify features use:

```bash
netlify dev
```

This starts on `http://localhost:8888` with full Netlify platform emulation.
