# Best setup: full agent control of Supabase

**Use Path B + C together** — not A alone.

| Path | What it does | Agent control |
|------|----------------|---------------|
| A — SQL Editor only | You paste SQL manually | Low — you do the work |
| **B — MCP** | Agent uses Supabase tools in Cursor | **High** — schema, SQL, logs, advisors |
| **C — DATABASE_URL** | Agent runs migrations from terminal | **High** — when MCP is slow or offline |

**B + C** = MCP for day-to-day building + direct DB URL as backup for migrations.

---

## One-time setup (10 minutes)

### 1. MCP — connect agent to Digikraal Property

1. **Cursor** → **Settings** → **MCP**
2. You should see **digikraal-supabase** (global) and/or **digikraal-property-supabase** (this project)
3. Both must use project: `lbywvjehgrzepohandgq`
4. Click **Refresh** / toggle off → on
5. **Sign in to Supabase** when the browser opens (approve access)
6. Status should show **green / connected**

Tell the agent: **"MCP refreshed"**

### 2. Database password — so agent can run SQL without you

1. Open: https://supabase.com/dashboard/project/lbywvjehgrzepohandgq/settings/database
2. Under **Database password** — use existing or **Reset database password** (save it somewhere safe)
3. Click **Connect** → **ORMs** → copy **URI** (Transaction pooler, port 6543)
4. Add one line to `.env.local`:

```env
DATABASE_URL=postgresql://postgres.lbywvjehgrzepohandgq:YOUR_PASSWORD_HERE@aws-0-eu-central-2.pooler.supabase.com:6543/postgres
```

Replace `YOUR_PASSWORD_HERE` with your real password (no brackets).

Tell the agent: **"DATABASE_URL added"**

### 3. Agent finishes the rest

After steps 1–2, the agent will:

- Create `deals` + `deal_line_items` tables
- Seed Golden Pond & Chardonnay
- Wire calculator save to Supabase (not local file only)
- Run `npm run db:verify` to confirm

---

## Verify yourself (optional)

```bash
npm run db:verify    # ✓ tables exist
npm run db:seed      # loads 2 historical deals
```

---

## Your keys (already correct in `.env.local`)

- URL: `https://lbywvjehgrzepohandgq.supabase.co`
- Publishable + secret keys — keep as-is
- Only missing piece is usually: **DATABASE_URL** + **MCP refresh**

---

## What the agent can do after this

- Apply migrations (`apply_migration`)
- Run SQL (`execute_sql`)
- List tables, check logs, security advisors
- Seed and CRUD deals via your app API
- Build new tables/features without SQL Editor copy-paste
