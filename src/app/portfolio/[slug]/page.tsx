import Link from "next/link";
import { notFound } from "next/navigation";
import { DealMetrics } from "@/components/portfolio/DealMetrics";
import { computeDeal } from "@/lib/calculations";
import { formatPercent, formatZAR } from "@/lib/format";
import { fetchDealBySlug } from "@/lib/deals";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DealDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const deal = await fetchDealBySlug(slug);
  if (!deal) notFound();

  const out = computeDeal(deal);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-brand"
      >
        <ArrowLeft className="h-4 w-4" />
        Portfolio
      </Link>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
        <div>
          <span className="rounded-full bg-brand/20 px-3 py-1 text-xs font-medium uppercase text-brand-bright">
            {deal.status}
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-bold sm:text-5xl">
            {deal.name}
          </h1>
          {deal.address && (
            <p className="mt-2 text-white/50">{deal.address}</p>
          )}
        </div>
        <div className="text-right">
          <p className="text-sm text-white/40">Gross profit</p>
          <p className="font-mono text-3xl font-bold text-emerald-400 tabular-nums">
            {formatZAR(out.grossProfit)}
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Bid price", value: formatZAR(deal.bidPrice) },
          { label: "All-in cost", value: formatZAR(out.totalAllInCost) },
          { label: "Market value", value: formatZAR(deal.marketValue) },
          { label: "ROI (rental)", value: formatPercent(out.roiRental) },
          ...(out.annualisedRoiOwnCapital != null
            ? [
                {
                  label: "Annualised ROI (own capital)",
                  value: formatPercent(out.annualisedRoiOwnCapital),
                },
              ]
            : []),
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-white/10 bg-[#12121a] p-5"
          >
            <p className="text-xs text-white/40">{s.label}</p>
            <p className="mt-2 font-mono text-lg font-semibold tabular-nums">
              {s.value}
            </p>
          </div>
        ))}
      </div>

      <DealMetrics deal={deal} output={out} />

      {deal.notes && (
        <p className="mt-8 rounded-xl border border-white/10 bg-[#12121a] p-5 text-sm text-white/60">
          {deal.notes}
        </p>
      )}
    </section>
  );
}
