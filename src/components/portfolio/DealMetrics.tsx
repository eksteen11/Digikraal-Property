"use client";

import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatPercent, formatZAR } from "@/lib/format";
import type { DealInput } from "@/types/deal";
import type { DealOutput } from "@/types/deal";

const COLORS = ["#0095da", "#00b4ff", "#22c55e", "#f59e0b", "#6b7280"];

export function DealMetrics({
  deal,
  output,
}: {
  deal: DealInput;
  output: DealOutput;
}) {
  const costItems = deal.costs
    .filter((c) => c.amount > 0 && !["bid", "vatExcl"].includes(c.key))
    .map((c) => ({ name: c.label, value: c.amount }));

  const phaseData = [
    { name: "Immediate", value: output.phaseTotals.immediate },
    { name: "Interim", value: output.phaseTotals.interim },
    { name: "Transfer", value: output.phaseTotals.transfer },
  ].filter((p) => p.value > 0);

  const cashflowData = [
    { name: "Rent", value: deal.rentalIncome },
    { name: "Bond", value: -output.bondPmt },
    { name: "Levy", value: -deal.monthlyLevy },
    { name: "Rates", value: -deal.monthlyRates },
  ];

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-2">
      <Panel title="Cost breakdown">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={costItems}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
              >
                {costItems.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => formatZAR(Number(v))}
                contentStyle={{
                  background: "#12121a",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel title="Cashflow timing (3 phases)">
        <div className="mb-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-[#0095da]/30 px-2 py-1 text-[#00b4ff]">
            Immediate — day of sale
          </span>
          <span className="rounded-full bg-emerald-500/20 px-2 py-1 text-emerald-300">
            Interim — before transfer
          </span>
          <span className="rounded-full bg-sky-500/20 px-2 py-1 text-sky-200">
            Transfer — balance & fees
          </span>
        </div>
        <div className="h-64 min-h-[256px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={phaseData}>
              <XAxis dataKey="name" tick={{ fill: "#a0a0b0", fontSize: 12 }} />
              <YAxis tick={{ fill: "#a0a0b0", fontSize: 12 }} />
              <Tooltip
                formatter={(v) => formatZAR(Number(v))}
                contentStyle={{
                  background: "#12121a",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {phaseData.map((entry, i) => (
                  <Cell
                    key={entry.name}
                    fill={
                      entry.name === "Immediate"
                        ? "#0095da"
                        : entry.name === "Interim"
                          ? "#22c55e"
                          : "#38bdf8"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-2 text-xs text-white/40">
          Own cash before transfer: {formatZAR(output.ownCashBeforeTransfer)}
          {deal.entryDate && deal.exitDate && (
            <>
              {" "}
              · {deal.entryDate} → {deal.exitDate}
              {output.holdingDays != null && ` (${output.holdingDays} days)`}
            </>
          )}
        </p>
      </Panel>

      <Panel title="Monthly cashflow">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cashflowData} layout="vertical">
              <XAxis type="number" tick={{ fill: "#a0a0b0", fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="name"
                width={60}
                tick={{ fill: "#a0a0b0", fontSize: 12 }}
              />
              <Tooltip
                formatter={(v) => formatZAR(Number(v))}
                contentStyle={{
                  background: "#12121a",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {cashflowData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.value >= 0 ? "#22c55e" : "#ef4444"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 text-lg font-semibold">
          Net monthly:{" "}
          <span
            className={
              output.monthlyCashflow >= 0
                ? "text-emerald-400"
                : "text-red-400"
            }
          >
            {formatZAR(output.monthlyCashflow)}
          </span>
        </p>
      </Panel>

      <Panel title="Investment metrics">
        <dl className="space-y-4">
          {[
            ["Cap rate", formatPercent(output.capRate)],
            ["DSCR", output.dscr.toFixed(2)],
            ["Break-even occupancy", formatPercent(output.breakEvenOccupancy)],
            ["ROI on cash invested", formatPercent(output.roiCashInvested)],
            ...(output.annualisedRoiOwnCapital != null
              ? [
                  [
                    "Annualised ROI (own capital)",
                    formatPercent(output.annualisedRoiOwnCapital),
                  ] as const,
                ]
              : []),
            ...(deal.ownCapital != null
              ? [["Own capital", formatZAR(deal.ownCapital)] as const]
              : []),
            ["Bond repayment / mo", formatZAR(output.bondPmt)],
          ].map(([k, v]) => (
            <div
              key={k}
              className="flex justify-between border-b border-white/5 pb-3"
            >
              <dt className="text-sm text-white/50">{k}</dt>
              <dd className="font-mono text-sm font-semibold tabular-nums">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      </Panel>

      <Panel title="All cost lines" className="lg:col-span-2">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-white/40">
                <th className="pb-3 pr-4">Item</th>
                <th className="pb-3 pr-4">Phase</th>
                <th className="pb-3 pr-4">Funding</th>
                <th className="pb-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {deal.costs.map((c) => (
                <tr key={c.key} className="border-b border-white/5">
                  <td className="py-2 pr-4">{c.label}</td>
                  <td className="py-2 pr-4 text-white/50">{c.phase ?? "—"}</td>
                  <td className="py-2 pr-4 text-white/50">
                    {c.funding?.replace("_", " ") ?? "—"}
                  </td>
                  <td className="py-2 text-right font-mono tabular-nums">
                    {formatZAR(c.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

function Panel({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-[#12121a] p-6 ${className}`}
    >
      <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold">
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}
