# AGENTS.md

Project architecture guide for AI agents and developers working on this codebase.

## Overview

Profit Pulse is a business automation dashboard built with TanStack Start, deployed on Netlify. It uses the Base44 SDK to communicate with a managed backend API for all data persistence.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Data Fetching | TanStack Query v5 |
| Backend | Base44 SDK |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
├── api/
│   └── base44Client.ts        # Base44 SDK client singleton; export `entities`
├── components/
│   └── Layout.tsx             # App shell: dark sidebar nav + mobile header
├── routes/
│   ├── __root.tsx             # HTML shell, QueryClient provider, root route
│   ├── index.tsx              # Dashboard (/)
│   ├── businesses.tsx         # /businesses
│   ├── campaigns.tsx          # /campaigns
│   ├── products.tsx           # /products
│   ├── automation.tsx         # /automation
│   └── wallet.tsx             # /wallet
└── styles.css                 # Tailwind + dark body styles
```

## Key Architectural Decisions

### Base44 SDK
All data persistence goes through `src/api/base44Client.ts`. The `entities` export wraps all CRUD operations. The `list()` method signature is positional: `list(sort?, limit?, skip?, fields?)`. To filter by fields use `filter(query, sort?, ...)` instead.

### TanStack Query
Every page uses `useQuery` for reads and `useMutation` for writes. Cache keys follow the entity name: `['businesses']`, `['campaigns']`, `['products']`, `['logs']`, `['transactions']`, `['payoutMethods']`.

### Root Route Pattern
`__root.tsx` defines:
- `shellComponent` — HTML wrapper with `<html>/<head>/<body>` and `QueryClientProvider`
- `component` — `RootComponent` that renders `Layout` + `Outlet` inside the React tree

### Theming
Dark theme throughout. `bg-gray-950` body, `bg-gray-900` cards, `border-gray-800` borders. No light mode.

## Coding Conventions

- TypeScript strict mode; entity responses typed as `any[]` (Base44 SDK is untyped)
- Tailwind utility classes only
- Modal forms use `fixed inset-0 z-50` overlay pattern with inline `useState`
- All mutations call `queryClient.invalidateQueries` on success

## Base44 Entities

| Entity | Required Fields |
|--------|----------------|
| `Business` | name |
| `Campaign` | business_id, name, platform |
| `Product` | business_id, name |
| `AutomationLog` | business_id, action |
| `WalletTransaction` | business_id, type, amount |
| `PayoutMethod` | business_id, type, label |
| `ConnectedAccount` | business_id, platform, platform_type |

## Development Commands

```bash
npm run dev      # Vite dev server on port 3000
npm run build    # Production build
netlify dev      # Full Netlify emulation on port 8888
```
