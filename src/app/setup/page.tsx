import { readFileSync } from "fs";
import Link from "next/link";
import { resolve } from "path";

export default function SetupPage() {
  const sql = readFileSync(
    resolve(process.cwd(), "supabase/RUN-THIS-IN-SQL-EDITOR.sql"),
    "utf8",
  );

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-[family-name:var(--font-syne)] text-3xl font-bold">
        One-time Supabase setup
      </h1>
      <p className="mt-4 text-white/60">
        Follow these 4 steps once. Then saving deals from the calculator will work.
      </p>

      <ol className="mt-8 list-decimal space-y-6 pl-6 text-white/80">
        <li>
          <a
            href="https://supabase.com/dashboard/project/lbywvjehgrzepohandgq/sql/new"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-bright underline"
          >
            Open Supabase SQL Editor
          </a>{" "}
          (sign in if asked)
        </li>
        <li>
          Select all SQL below (<kbd className="rounded bg-white/10 px-1">Cmd+A</kbd> in the box), then copy (
          <kbd className="rounded bg-white/10 px-1">Cmd+C</kbd>)
        </li>
        <li>Paste into the SQL Editor and click the green <strong>Run</strong> button</li>
        <li>
          Come back here and{" "}
          <Link href="/calculator" className="text-brand-bright underline">
            try Save on the calculator
          </Link>
        </li>
      </ol>

      <textarea
        readOnly
        className="mt-8 h-64 w-full rounded-xl border border-white/10 bg-[#12121a] p-4 font-mono text-xs text-white/80 focus:border-brand focus:outline-none"
        defaultValue={sql}
      />
      <p className="mt-2 text-sm text-white/50">Click inside the box, then press Cmd+A to select all.</p>

      <p className="mt-4 text-sm text-white/40">
        File also saved at: supabase/RUN-THIS-IN-SQL-EDITOR.sql
      </p>

      <div className="mt-8 rounded-xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-white/80">
        <p className="font-semibold text-amber-200">MCP fix (for Cursor agent)</p>
        <p className="mt-2">
          MCP was pointing at the wrong project. It is now set to{" "}
          <code className="text-brand-bright">lbywvjehgrzepohandgq</code>. In Cursor →
          Settings → MCP → refresh <strong>digikraal-supabase</strong>, then tell the
          agent: &quot;MCP refreshed&quot;.
        </p>
        <p className="mt-2 text-white/50">
          See SUPABASE-MCP-SETUP.md in the project folder.
        </p>
      </div>
    </section>
  );
}
