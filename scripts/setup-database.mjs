/**
 * Creates deals tables using Supabase REST + service role.
 * Requires: DATABASE_URL in .env.local (from Supabase → Settings → Database → URI)
 * Or run the SQL file in Supabase SQL Editor (see SETUP.md).
 */
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

function loadEnv() {
  try {
    const raw = readFileSync(resolve(root, ".env.local"), "utf8");
    for (const line of raw.split("\n")) {
      const m = line.match(/^([^#=]+)=(.*)$/);
      if (m) process.env[m[1].trim()] = m[2].trim();
    }
  } catch {
    /* ignore */
  }
}

loadEnv();

const dbUrl = process.env.DATABASE_URL || process.env.SUPABASE_DB_URL;

if (!dbUrl) {
  console.log(`
Digikraal Property — database setup

Option A (easiest): Supabase SQL Editor
  1. Open: https://supabase.com/dashboard/project/lbywvjehgrzepohandgq/sql/new
  2. Copy ALL text from: supabase/migrations/001_deals_schema.sql
  3. Paste → click Run
  4. Then run: curl -X POST http://localhost:3000/api/seed

Option B: Add database password to .env.local (one line):
  DATABASE_URL=postgresql://postgres.lbywvjehgrzepohandgq:[YOUR-DB-PASSWORD]@aws-0-eu-central-2.pooler.supabase.com:6543/postgres

  Get password: Supabase → Project Settings → Database → Database password (reset if needed)
  Then run: node scripts/setup-database.mjs
`);
  process.exit(1);
}

const { default: postgres } = await import("postgres");
const sql = postgres(dbUrl, { ssl: "require", max: 1 });
const migration = readFileSync(
  resolve(root, "supabase/migrations/001_deals_schema.sql"),
  "utf8",
);

try {
  await sql.unsafe(migration);
  console.log("✓ Tables created successfully.");
  console.log("Next: curl -X POST http://localhost:3000/api/seed");
} catch (e) {
  console.error("Migration failed:", e.message);
  process.exit(1);
} finally {
  await sql.end();
}
