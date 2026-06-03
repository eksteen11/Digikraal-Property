import { readFileSync } from "fs";
import { NextResponse } from "next/server";
import { resolve } from "path";
import { createServerClient } from "@/lib/supabase/server";

export async function POST() {
  const dbUrl =
    process.env.DATABASE_URL || process.env.SUPABASE_DB_URL;

  if (dbUrl) {
    try {
      const { default: postgres } = await import("postgres");
      const sql = postgres(dbUrl, { ssl: "require", max: 1 });
      const migration = readFileSync(
        resolve(
          process.cwd(),
          "supabase/migrations/001_deals_schema.sql",
        ),
        "utf8",
      );
      await sql.unsafe(migration);
      await sql.end();
      return NextResponse.json({ ok: true, method: "direct" });
    } catch (e) {
      return NextResponse.json(
        { error: e instanceof Error ? e.message : "Migration failed" },
        { status: 500 },
      );
    }
  }

  const supabase = createServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured in .env.local" },
      { status: 500 },
    );
  }

  const { error } = await supabase.from("deals").select("id").limit(1);
  if (!error) {
    return NextResponse.json({ ok: true, message: "Tables already exist" });
  }

  if (error.message.includes("Could not find the table")) {
    return NextResponse.json(
      {
        error: "Tables not created yet",
        needsSql: true,
        sqlEditorUrl:
          "https://supabase.com/dashboard/project/lbywvjehgrzepohandgq/sql/new",
        steps: [
          "Open the SQL Editor link above (sign in to Supabase)",
          "Open file: supabase/migrations/001_deals_schema.sql in this project",
          "Select all → Copy → Paste into SQL Editor → Click Run",
          "Then POST /api/seed to load Golden Pond & Chardonnay",
        ],
      },
      { status: 400 },
    );
  }

  return NextResponse.json({ error: error.message }, { status: 500 });
}
