/**
 * Quick check: can we reach your Supabase project?
 * Run: node scripts/verify-supabase.mjs
 */
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const env = readFileSync(resolve(root, ".env.local"), "utf8");
const get = (k) => env.match(new RegExp(`^${k}=(.+)$`, "m"))?.[1]?.trim();

const url = get("NEXT_PUBLIC_SUPABASE_URL");
const key = get("SUPABASE_SERVICE_ROLE_KEY") ?? get("NEXT_PUBLIC_SUPABASE_ANON_KEY");

if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or keys in .env.local");
  process.exit(1);
}

const res = await fetch(`${url}/rest/v1/deals?select=slug&limit=1`, {
  headers: {
    apikey: key,
    Authorization: `Bearer ${key}`,
  },
});

const body = await res.text();
if (res.ok) {
  console.log("✓ Connected to Supabase. `deals` table exists.");
  console.log(body || "(empty — run npm run db:seed)");
} else if (body.includes("Could not find the table")) {
  console.log("✓ Connected, but tables missing — run SQL or npm run db:setup");
  console.log("  → supabase/RUN-THIS-IN-SQL-EDITOR.sql in SQL Editor");
} else {
  console.error("✗ Error", res.status, body);
  process.exit(1);
}
