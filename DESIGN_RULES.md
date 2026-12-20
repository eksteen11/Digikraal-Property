# Digikraal Property — Design Rules

> Visual masterpiece for investor presentations. Bold. Premium. Trustworthy.

---

## 1. Brand Identity

| Element | Rule |
|---------|------|
| **Primary brand** | Digikraal (logo + wordmark) |
| **Product name** | **Digikraal Property** (site title, nav, hero) |
| **Logo — dark backgrounds** | White vertical logo (`DK_Logo_White`) |
| **Logo — light accents** | Blue vertical logo (`DK_Logo_Blue`) |
| **Favicon** | `dk` monogram from logo |

---

## 2. Color System

### Dark Mode (Default)

```
Background primary     #0A0A0F        (near-black, slight blue undertone)
Background elevated    #12121A        (cards, panels)
Background subtle      #1A1A24        (hover, secondary surfaces)

Brand blue primary     #0095DA        (logo blue — buttons, links, charts)
Brand blue bright      #00B4FF        (hover, glow accents)
Brand blue muted       #0095DA/20     (tints, badges)

Text primary           #FFFFFF
Text secondary         #A0A0B0
Text muted             #6B6B7B

Success / profit       #22C55E        (positive ROI, cashflow)
Warning                #F59E0B
Danger / loss          #EF4444        (negative cashflow)

Border default         #FFFFFF/10
Border focus           #0095DA
```

### Light Mode (Optional — Phase 5)
- White `#FFFFFF` background, `#0A0A0F` text, same brand blue accents

---

## 3. Typography

| Role | Font | Weight | Size (desktop) |
|------|------|--------|----------------|
| Display / Hero | **Syne** or **Clash Display** | 700–800 | 56–72px |
| H1 | Syne | 700 | 40–48px |
| H2 | Syne | 600 | 28–32px |
| H3 | Inter | 600 | 20–24px |
| Body | **Inter** | 400 | 16px |
| Small / labels | Inter | 500 | 12–14px |
| Numbers / money | **JetBrains Mono** or Inter tabular | 600 | varies |

- Max 2 font families: **Syne** (headlines) + **Inter** (everything else)
- Money always: `font-mono tabular-nums`, prefixed `R` with space thousands (`R 1 136 000`)

---

## 4. Spacing & Layout

- Base unit: **4px** — use Tailwind scale (`p-4`, `gap-6`, `py-16`)
- Page max-width: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Section vertical rhythm: `py-16` desktop, `py-10` mobile
- Card padding: `p-6` standard, `p-8` hero cards
- Grid: 12-column mental model; cards in `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`

---

## 5. Components

### Buttons
- **Primary:** Brand blue bg, white text, `rounded-xl`, `px-6 py-3`, hover glow (`shadow-[0_0_20px_rgba(0,149,218,0.4)]`)
- **Secondary:** Transparent, blue border, blue text
- **Ghost:** Text only, blue on hover

### Cards
- `bg-[#12121A] border border-white/10 rounded-2xl`
- Subtle top gradient line on hover: `before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-brand-blue before:to-transparent`
- Deal cards: large property name, status pill, big profit number, mini sparkline

### Status Pills
| Status | Color |
|--------|-------|
| Prospect | gray |
| Won / Acquired | blue |
| Improving | amber |
| Listed | purple |
| Sold | green |
| Rented | teal |

### Inputs (Calculator)
- Dark input: `bg-[#1A1A24] border-white/10 rounded-lg`
- Focus ring: brand blue
- Labels above, helper text below in muted
- Live-calculated outputs in highlighted panel with blue left border

### Charts (Recharts)
- Primary series: brand blue `#0095DA`
- Secondary: `#00B4FF` at 60% opacity
- Profit: green `#22C55E`
- Costs: muted grays + amber for fees
- Dark chart background, no grid clutter, minimal axes

---

## 6. Motion & Interaction

- Page enter: fade + slight y-translate (Framer Motion, 0.4s ease)
- Stagger children on lists (0.05s delay each)
- Number counters animate on scroll-into-view (portfolio stats)
- Calculator outputs: subtle pulse on change
- Hover on cards: `scale-[1.02]` + border brighten
- **No** excessive animation — calm, confident, premium

---

## 7. Imagery & Icons

- Property photos: full-bleed hero with dark gradient overlay bottom
- Icons: **Lucide React** — thin stroke, 20–24px
- No stock clipart; use geometric shapes and data viz as visual interest
- Drone/photo marketing step: camera + drone Lucide icons

---

## 8. Key Screens — Visual Hierarchy

### Home `/`
1. Full-viewport hero: logo, "Digikraal Property", one-line value prop, CTA
2. Portfolio snapshot: 2 deal cards + aggregate ROI stat
3. "How it works" teaser (3 steps)
4. Footer with Digikraal branding

### How It Works `/how-it-works`
1. Horizontal or vertical timeline with 7 steps
2. Each step: icon, title, 2-line description, optional stat
3. Closing CTA: "See our track record" → portfolio

### Calculator `/calculator`
1. Two-column: inputs left (scrollable sections), live results sticky right
2. Results panel: big numbers for All-in Cost, Gross Profit, ROI %
3. Expandable formula tooltips (ℹ️) matching Excel row labels

### Portfolio `/portfolio`
1. Filter bar: status, sort by profit/ROI/date
2. Deal cards in grid — bold profit figure, ROI badge
3. Empty state for new pipeline deals

### Deal Detail `/portfolio/[slug]`
1. Hero: property name, address, status, key dates
2. Stat row: Purchase | All-in | Sale | Profit | ROI
3. Tabs: Costs | Cashflow | Payments | Capital ROI
4. Charts below tabs

---

## 9. Responsive Rules

- Mobile-first
- Hero text scales down gracefully (`text-4xl` → `text-6xl`)
- Calculator stacks: inputs top, results bottom sticky bar on mobile
- Tables → horizontal scroll or card stack on small screens
- Touch targets min 44px

---

## 10. Trust & Investor Signals

- Real numbers from completed deals (not lorem ipsum)
- "Verified against acquisition spreadsheet" footnote on historical deals
- Clear labeling: Gross vs Net profit, assumptions stated
- Formula transparency (expandable)
- Professional, calm tone — no hype language

---

## 11. Don'ts

- ❌ Generic bootstrap/admin template look
- ❌ Light gray on white (low contrast)
- ❌ More than 2 font families
- ❌ Rainbow chart colors
- ❌ Cluttered dashboards — one main action per screen
- ❌ Hiding assumptions on ROI calculations

---

*Reference logos: `/assets/DK_Logo_Blue` and `/assets/DK_Logo_White`*
