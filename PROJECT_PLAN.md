# Digikraal Property — Project Plan

> Investor-facing property investment platform  
> Buy below market → improve → flip or rent → prove ROI to investors

---

## 1. Business Context

Digikraal acquires distressed property through:
- Bank repos & sheriff auctions
- Deceased estates
- Direct from banks or original owners

**Deal lifecycle:**
1. Bid below market value (10% deposit on day of sale)
2. Settle outstanding municipality rates & body corporate levies
3. Structural/cosmetic improvements (painting, repairs)
4. Secure bond / proof of funds (within days)
5. Professional marketing (photos, drone, video) → Property24 listing
6. **Primary exit:** Back-to-back sale before transfer completes
7. **Fallback:** Register at deeds office → rent out

**Current portfolio:** 2 completed deals (Golden Pond Kirstenhof, Oude Chardonnay Paarl) with full financial models in Excel.

---

## 2. Platform Goals

| Audience | Need |
|----------|------|
| **Investors** | See how the model works, historical returns, trust the numbers |
| **Digikraal team** | Model new deals, track active pipeline, compare scenarios |
| **Presentations** | Bold, premium visual experience — not a spreadsheet |

---

## 3. Core776 Modules (Build Order)

### Phase 1 — Foundation & Brand
- Next.js 15 (App Router) + TypeScript + Tailwind CSS
- Digikraal design system (dark mode, brand blue, white wordmark)
- Layout: hero header with logo, nav, footer
- Framer Motion page transitions

### Phase 2 — Business Model Story (`/how-it-works`)
- Visual step-by-step timeline of the deal lifecycle
- Animated cards: Auction → Deposit → Settle → Improve → Bond → Market → Sell/Rent
- Key stats callouts (below-market discount %, typical hold period)
- Investor trust signals

### Phase 3 — Calculator Engine (`/calculator`)
- TypeScript module mirroring **every Excel formula** from the spreadsheet
- Live interactive form — change any input → instant recalc
- Sections:
  - **Purchase costs** (bid, VAT, sheriff, rates, levies, improvements, facilitator, transfer duty, attorney, bond)
  - **Cashflow** (rent, monthly rates/levies, bond PMT, positive/negative cashflow)
  - **Exit** (market value, gross profit, equity)
  - **Metrics** (ROI %, Cap Rate, DSCR, Break-even occupancy)
  - **Capital & time ROI** (own cash vs borrowed, entry/exit dates → annualised return)
- Save new deal to Supabase

### Phase 4 — Portfolio & Deal Detail (`/portfolio`, `/portfolio/[slug]`)
- Dashboard cards for all deals (status, purchase, sale, profit, ROI badge)
- **Historical:** Golden Pond Kirstenhof + Oude Chardonnay (seeded from Excel)
- Deal detail page:
  - Full cost breakdown table (matches spreadsheet rows)
  - Payment schedule (day of sale / 21 days / transfer)
  - Actual payments made
  - Charts: cost composition pie, cashflow bar, equity waterfall
  - Capital ROI panel (own vs lent, annualised)

### Phase 5 — Polish & Pipeline
- Add/edit deals via UI (CRUD → Supabase)
- Deal status pipeline: `Prospect → Won → Improving → Listed → Sold | Rented`
- Aggregate portfolio stats for investor dashboard
- Mobile-responsive, micro-interactions, loading states
- Export deal summary (PDF or print-friendly view) — optional stretch

---

## 4. Excel Formula Map (Source of Truth)

All formulas live in `src/lib/calculations/` and are unit-tested against spreadsheet values.

| Field | Formula |
|-------|---------|
| VAT-exclusive price | `IF(vatRate=0, bidPrice, bidPrice/(1+vatRate))` |
| Sheriff fee | `MIN(40000, MAX(3000, 0.06×MIN(bid,100k) + 0.035×MIN(MAX(bid-100k,0),300k) + 0.015×MAX(bid-400k,0)))` |
| Transfer duty | SARS 2025/26 bracket scale (0% up to R1.21M, then 3/6/8/11/13%) |
| Transfer attorney | `ROUND((vatExclPrice × 0.015 + 15000) × (1 + vatRate), 0)` |
| Bond costs | `ROUND((bidPrice × 0.012 + 9000) × 1.15, 0)` |
| Bond PMT | `PMT(annualRate/12, termMonths, -bondAmount)` |
| Total all-in cost | `SUM(all line items) - vatExclPrice` (bond credit nets out) |
| Gross profit | `marketValue - totalAllInCost` |
| Equity | `marketValue - totalAllInCost` |
| Monthly cashflow | `rent - (bondPMT + monthlyLevy + monthlyRates)` |
| ROI (rental) | `(rent × 12) / totalAllInCost` |
| ROI (cash invested) | `((cashflow×12) + (allInCost × capGrowth)) / (allInCost - bondAmount)` |
| Cap rate | `((rent - levy - rates) × 12) / totalAllInCost` |
| DSCR | `((rent - levy - rates) × 12) / (bondPMT × 12)` |
| Break-even occupancy | `monthlyCosts / rent` |
| **Annualised ROI (own capital)** | `((exitValue - ownCapitalInvested) / ownCapitalInvested) / yearsHeld × 100` |

---

## 5. Seed Data (Historical Deals)

### Golden Pond Kirstenhof
- Bid: R1,136,000 | All-in: R1,450,409 | Market: R1,800,000
- Gross profit: R349,591 | Equity: R349,591
- Rent: R16,500/mo | Cashflow: +R2,897/mo
- Payments made: R408,443 (deposit, sheriff, attorneys, builder, etc.)

### Oude Chardonnay Estate, Paarl
- Bid: R1,480,000 | All-in: R1,823,392 | Market: R2,080,000
- Gross profit: R256,608 | Net after tax estimate: R200,154
- Rent: R15,000/mo | Cashflow: −R7,121/mo (flip-focused)
- Payments made: R320,758

*Capital split (own vs lent) and exact entry/exit dates — to be confirmed with you per deal.*

---

## 6. Supabase Schema (Draft)

```
deals
  id, slug, name, address, status, auction_date
  bid_price, vat_rate, deposit, market_value
  rental_income, monthly_levy, monthly_rates
  bond_rate, bond_term_months, bond_amount
  capital_growth_rate
  own_capital, borrowed_capital, loan_interest_rate
  entry_date, exit_date
  notes, created_at, updated_at

deal_line_items
  id, deal_id, category, label, amount
  payable_timing (day_of_sale | 21_days | transfer)
  sort_order

deal_payments
  id, deal_id, label, amount, paid_date, notes
```

Calculated fields (total cost, profit, ROI, etc.) computed at read time from line items + deal inputs — not stored redundantly.

---

## 7. Pages & Routes

| Route | Purpose |
|-------|---------|
| `/` | Hero + portfolio snapshot + CTA to calculator & how-it-works |
| `/how-it-works` | Business model visual story |
| `/calculator` | New deal modelling (live formulas) |
| `/portfolio` | All deals grid |
| `/portfolio/[slug]` | Single deal deep-dive |
| `/portfolio/new` | Create deal (optional alias of calculator + save) |

---

## 8. Success Criteria

- [ ] Both historical deals display with numbers matching Excel (±R1 rounding)
- [ ] Calculator recalculates instantly on any input change
- [ ] Investor can understand the business model in < 3 minutes on `/how-it-works`
- [ ] New deals save to Supabase and appear in portfolio
- [ ] Annualised ROI on own capital displays when dates + capital split provided
- [ ] Looks premium on mobile and desktop — worthy of an investor pitch

---

## 9. Open Items (Need From You)

1. **Golden Pond** — own capital vs borrowed capital amounts + entry/exit dates
2. **Oude Chardonnay** — same
3. ~~Product name~~ → **Digikraal Property**
4. Any additional line-item categories for future deals?
5. **Access (confirm):** User indicated Supabase + new DB — likely public read / team edit (see TECH_STACK)
6. ~~Chardonnay cashflow~~ → Same 3-phase model as Golden Pond (immediate / interim / transfer + funding type per line)

---

## 10. Timeline Estimate

| Phase | Effort |
|-------|--------|
| 1 Foundation | ~2 hrs |
| 2 How-it-works | ~1.5 hrs |
| 3 Calculator | ~3 hrs |
| 4 Portfolio + seed | ~2.5 hrs |
| 5 Polish + Supabase CRUD | ~2 hrs |
| **Total** | **~11 hrs** |

---

*Confirm this plan → we start Phase 1 immediately.*
