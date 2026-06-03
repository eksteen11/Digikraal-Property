# Digikraal Property — Supabase setup

## 1. Paste API keys into `.env.local`

**File location (full path):**

```
/Users/djeksteen/Documents/Codex/Digikraal Property/.env.local
```

In Cursor: open the project folder **Digikraal Property** → click `.env.local` in the file tree.

### Where to get the values

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Open your **Digikraal Property** project (`lbywvjehgrzepohandgq`)
3. **Project Settings** (gear) → **API**
4. Copy and paste:

| Variable in `.env.local` | Supabase dashboard label |
|--------------------------|---------------------------|
| `NEXT_PUBLIC_SUPABASE_URL` | **Project URL** |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | **anon** `public` key (or **Publishable** key) |
| `SUPABASE_SERVICE_ROLE_KEY` | **service_role** `secret` key |

The project URL is already filled if it matches your MCP-linked project. After pasting keys, save the file.

**Important:** Do not commit `.env.local` (it is in `.gitignore`).

---

## 2. Option B — Cursor Supabase MCP

Your Cursor **Digikraal Supabase** MCP is linked to:

`https://fpvikgidptvhfzvhtkkz.supabase.co`

If that is this new empty project, you only need to paste keys into `.env.local` for the Next.js app. Migrations can be applied via MCP without pasting the service role in chat.

If you created a **different** Supabase project, reconnect MCP to that project (Cursor Settings → MCP → Digikraal Supabase) or paste that project’s URL and keys into `.env.local` instead.

---

## 3. Decisions locked for v1

| Item | Choice |
|------|--------|
| Access | **Option B** — MCP for DB work; app uses env keys |
| Database | Empty project — we create tables |
| Region | Western Cape (hosting: pick closest Supabase region in dashboard, e.g. EU if WC not listed) |
| Auth | **None** for v1 — public read/write via API with service patterns; tighten in v2 |

---

## 4. Database tables (one-time)

1. Supabase Dashboard → **SQL Editor**
2. Paste and run the full contents of `supabase/migrations/001_deals_schema.sql`
3. Optional: seed deals via terminal:
   ```bash
   curl -X POST http://localhost:3000/api/seed
   ```

## 5. Run the app

```bash
npm run dev
```

Open http://localhost:3000
