import Link from "next/link";
import { computeDeal } from "@/lib/calculations";
import { formatPercent, formatZAR } from "@/lib/format";
import type { DealInput } from "@/types/deal";
import { cn } from "@/lib/utils";
import { ArrowUpRight, TrendingUp } from "lucide-react";

export function DealCard({ deal }: { deal: DealInput }) {
  const out = computeDeal(deal);
  const positive = out.grossProfit >= 0;

  return (
    <Link
      href={`/portfolio/${deal.slug}`}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#12121a] p-6 transition hover:scale-[1.02] hover:border-brand/40"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="rounded-full bg-brand/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-brand-bright">
            {deal.status}
          </span>
          <h3 className="mt-3 font-[family-name:var(--font-syne)] text-xl font-bold text-white">
            {deal.name}
          </h3>
          {deal.address && (
            <p className="mt-1 text-sm text-white/50">{deal.address}</p>
          )}
        </div>
        <ArrowUpRight className="h-5 w-5 text-white/30 transition group-hover:text-brand" />
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-white/40">All-in cost</p>
          <p className="mt-1 font-mono text-sm font-semibold tabular-nums">
            {formatZAR(out.totalAllInCost, true)}
          </p>
        </div>
        <div>
          <p className="text-xs text-white/40">Gross profit</p>
          <p
            className={cn(
              "mt-1 font-mono text-sm font-semibold tabular-nums",
              positive ? "text-emerald-400" : "text-red-400",
            )}
          >
            {formatZAR(out.grossProfit, true)}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-brand-bright">
        <TrendingUp className="h-4 w-4" />
        <span>ROI rental {formatPercent(out.roiRental)}</span>
      </div>
    </Link>
  );
}
