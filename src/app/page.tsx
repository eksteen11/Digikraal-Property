import Link from "next/link";
import { DealCard } from "@/components/portfolio/DealCard";
import { computeDeal } from "@/lib/calculations";
import { formatZAR } from "@/lib/format";
import { listDeals } from "@/lib/deals";
import { ArrowRight, Building2, LineChart, Shield } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const seedDeals = await listDeals();
  const totals = seedDeals.map((d) => computeDeal(d));
  const totalProfit = totals.reduce((s, t) => s + t.grossProfit, 0);
  const totalInvested = totals.reduce((s, t) => s + t.totalAllInCost, 0);

  return (
    <section>
      <div className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,149,218,0.15)_0%,_transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Digikraal · Property investment
          </p>
          <h1 className="mt-4 max-w-4xl font-[family-name:var(--font-syne)] text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="gradient-text">Digikraal Property</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70 sm:text-xl">
            We buy below market — sheriff auctions, bank repos, deceased estates —
            improve, market, and flip or rent. Transparent numbers for investors.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 text-base font-semibold text-white transition hover:bg-brand-bright glow-blue"
            >
              View track record
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-8 py-4 text-base font-semibold text-white transition hover:border-brand/50"
            >
              How the model works
            </Link>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            <StatCard
              icon={<Building2 className="h-6 w-6 text-brand" />}
              label="Deals completed"
              value={String(seedDeals.length)}
            />
            <StatCard
              icon={<LineChart className="h-6 w-6 text-emerald-400" />}
              label="Combined gross profit"
              value={formatZAR(totalProfit, true)}
            />
            <StatCard
              icon={<Shield className="h-6 w-6 text-brand-bright" />}
              label="Capital deployed"
              value={formatZAR(totalInvested, true)}
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold">
            Portfolio snapshot
          </h2>
          <Link
            href="/portfolio"
            className="text-sm font-medium text-brand hover:text-brand-bright"
          >
            See all →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {seedDeals.map((deal) => (
            <DealCard key={deal.slug} deal={deal} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#12121a]/80 p-6 backdrop-blur">
      {icon}
      <p className="mt-4 text-sm text-white/50">{label}</p>
      <p className="mt-1 font-[family-name:var(--font-syne)] text-2xl font-bold tabular-nums">
        {value}
      </p>
    </div>
  );
}
