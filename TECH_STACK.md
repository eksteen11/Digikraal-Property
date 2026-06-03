# Digikraal Property — Tech Stack

---

## Core Framework

| Layer | Choice | Why |
|-------|--------|-----|
| **Framework** | Next.js 15 (App Router) | SSR for fast first paint, API routes, file-based routing |
| **Language** | TypeScript (strict) | Type-safe calculator engine, fewer runtime bugs |
| **Styling** | Tailwind CSS v4 | Utility-first, matches design tokens, fast iteration |
| **UI primitives** | shadcn/ui (customized dark theme) | Accessible inputs, dialogs, tabs — styled to brand |

---

## Data & Backend

| Layer | Choice | Why |
|-------|--------|-----|
| **Database** | Supabase (PostgreSQL) | Already connected to Digikraal; realtime optional later |
| **ORM / Client** | `@supabase/supabase-js` + server client | Official SDK, RLS-ready |
| **Migrations** | Supabase MCP / SQL migrations | Schema in repo under `supabase/migrations/` |
| **Validation** | Zod | Deal input schemas shared client ↔ server |

---

## Frontend Libraries

| Library | Purpose |
|---------|---------|
| **Framer Motion** | Page transitions, stagger, number animations |
| **Recharts** | Cost pie, cashflow bars, equity waterfall |
| **Lucide React** | Icons |
| **react-hook-form** | Calculator form state |
| **date-fns** | Entry/exit dates, annualised ROI period calc |

---

## Calculation Engine

```
src/lib/calculations/
  ├── sheriff-fee.ts
  ├── transfer-duty.ts
  ├── transfer-attorney.ts
  ├── bond-costs.ts
  ├── bond-pmt.ts
  ├── deal-totals.ts
  ├── metrics.ts          # ROI, cap rate, DSCR, break-even
  ├── capital-roi.ts      # own vs borrowed, annualised
  ├── index.ts            # computeDeal(dealInput) → DealOutput
  └── __tests__/          # Vitest — assert against Excel seed values
```

- **No** server-side Excel dependency — pure TypeScript math
- PMT implemented locally (Excel-compatible)

---

## Project Structure

```
digikraal-property/
├── public/
│   ├── logo-white.png
│   ├── logo-blue.png
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                    # Home
│   │   ├── how-it-works/page.tsx
│   │   ├── calculator/page.tsx
│   │   ├── portfolio/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   └── api/deals/route.ts          # CRUD
│   ├── components/
│   │   ├── layout/                     # Header, Footer, Nav
│   │   ├── ui/                         # shadcn
│   │   ├── calculator/                 # Form sections, results panel
│   │   ├── portfolio/                  # DealCard, DealDetail, Charts
│   │   └── home/                       # Hero, Stats, Timeline teaser
│   ├── lib/
│   │   ├── calculations/               # Formula engine
│   │   ├── supabase/                   # Client + server helpers
│   │   ├── format.ts                   # ZAR currency formatting
│   │   └── seed-data.ts                # Golden Pond + Chardonnay
│   └── types/
│       └── deal.ts                     # Deal, LineItem, DealOutput types
├── supabase/
│   └── migrations/
│       └── 001_deals_schema.sql
├── PROJECT_PLAN.md
├── DESIGN_RULES.md
├── TECH_STACK.md
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Supabase Schema

```sql
-- deals: core property record + scalar inputs
-- deal_line_items: flexible cost rows (mirrors Excel rows 6–22)
-- deal_payments: actual cash outflows (Payments Made section)

-- RLS (Phase 5):
--   public: SELECT on deals where status != 'draft'
--   authenticated admin: ALL
```

---

## Testing

| Tool | Scope |
|------|-------|
| **Vitest** | Unit tests for every formula vs Excel expected values |
| **Playwright** (optional Phase 5) | Calculator E2E smoke test |

Seed test fixtures from Golden Pond & Chardonnay spreadsheets.

---

## Deployment

| Target | Notes |
|--------|-------|
| **Vercel** | Default for Next.js; env vars for Supabase |
| **Env vars** | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server only) |

---

## Dev Commands

```bash
npm create next-app@latest . --typescript --tailwind --app --src-dir
npm install @supabase/supabase-js framer-motion recharts lucide-react zod react-hook-form date-fns
npm install -D vitest @testing-library/react
npm run dev          # localhost:3000
npm run test         # formula unit tests
npm run build        # production check
```

---

## Security Notes

- Service role key **never** exposed to client
- Deal writes via API route with validation (auth added in Phase 5)
- Input sanitization via Zod schemas
- No PII in public deal views unless explicitly added later

---

## Out of Scope (v1)

- User authentication / investor login portals
- PDF export
- Property24 API integration
- Multi-currency
- Excel import upload

---

*Stack locked after plan confirmation → scaffold in Phase 1.*
