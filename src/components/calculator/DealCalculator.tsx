"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  bondRegistrationCosts,
  computeDeal,
  sheriffFee,
  transferAttorneyFee,
  transferDuty,
  vatExclPrice,
} from "@/lib/calculations";
import { formatPercent, formatZAR } from "@/lib/format";
import { slugify } from "@/lib/slugify";
import type { DealInput } from "@/types/deal";
import { Loader2, Save } from "lucide-react";

function defaultDeal(): DealInput {
  const bid = 1_000_000;
  const vat = 0;
  const excl = vatExclPrice(bid, vat);
  const sheriff = sheriffFee(bid);
  const duty = transferDuty(bid, vat);
  const attorney = transferAttorneyFee(excl, vat);
  const bond = bondRegistrationCosts(bid);
  const deposit = bid * 0.1;
  return {
    slug: "new-deal",
    name: "New deal",
    status: "prospect",
    bidPrice: bid,
    vatRate: vat,
    deposit,
    marketValue: 1_400_000,
    rentalIncome: 12_000,
    monthlyLevy: 800,
    monthlyRates: 900,
    bondRate: 0.11,
    bondTermMonths: 240,
    capitalGrowthRate: 0.03,
    ownCapital: deposit,
    borrowedCapital: bid - deposit,
    entryDate: new Date().toISOString().slice(0, 10),
    costs: [
      { key: "bid", label: "Bid / Purchase Price", amount: bid },
      { key: "vatExcl", label: "Bid (VAT Exclusive)", amount: excl },
      {
        key: "deposit",
        label: "Deposit (day of sale)",
        amount: deposit,
        phase: "immediate",
        funding: "own_cash",
        inAllInCost: false,
      },
      {
        key: "sheriff",
        label: "Sheriff Fee",
        amount: sheriff,
        phase: "immediate",
        funding: "own_cash",
        isFormula: true,
      },
      { key: "rates", label: "Outstanding Rates", amount: 0, phase: "interim", funding: "own_cash" },
      { key: "levies", label: "Outstanding Levies", amount: 0, phase: "interim", funding: "own_cash" },
      { key: "builder", label: "Improvements", amount: 0, phase: "interim", funding: "own_cash" },
      { key: "facilitator", label: "Facilitator Fee", amount: 0, phase: "immediate", funding: "own_cash" },
      {
        key: "transferBalance",
        label: "Balance on transfer",
        amount: bid - deposit,
        phase: "transfer",
        funding: "bond",
        inAllInCost: false,
      },
      { key: "transferDuty", label: "Transfer Duty", amount: duty, phase: "transfer", funding: "sale_proceeds", isFormula: true },
      { key: "attorney", label: "Transfer Attorney", amount: attorney, phase: "transfer", funding: "sale_proceeds", isFormula: true },
      { key: "bond", label: "Bond Costs", amount: bond, phase: "transfer", funding: "sale_proceeds", isFormula: true },
      { key: "bondCredit", label: "Bond Costs Credit", amount: -bond },
    ],
  };
}

export function DealCalculator() {
  const [deal, setDeal] = useState<DealInput>(defaultDeal);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);
  const output = useMemo(() => computeDeal(deal), [deal]);

  function updateField<K extends keyof DealInput>(key: K, value: DealInput[K]) {
    setDeal((d) => {
      const next = { ...d, [key]: value };
      if (key === "bidPrice" || key === "vatRate") {
        const excl = vatExclPrice(next.bidPrice, next.vatRate);
        const sheriff = sheriffFee(next.bidPrice);
        const duty = transferDuty(next.bidPrice, next.vatRate);
        const attorney = transferAttorneyFee(excl, next.vatRate);
        const bond = bondRegistrationCosts(next.bidPrice);
        const dep = key === "bidPrice" ? next.bidPrice * 0.1 : next.deposit;
        next.deposit = dep;
        next.costs = next.costs.map((c) => {
          if (c.key === "bid") return { ...c, amount: next.bidPrice };
          if (c.key === "vatExcl") return { ...c, amount: excl };
          if (c.key === "sheriff") return { ...c, amount: sheriff };
          if (c.key === "deposit") return { ...c, amount: dep };
          if (c.key === "transferBalance")
            return { ...c, amount: next.bidPrice - dep };
          if (c.key === "transferDuty") return { ...c, amount: duty };
          if (c.key === "attorney") return { ...c, amount: attorney };
          if (c.key === "bond") return { ...c, amount: bond };
          if (c.key === "bondCredit") return { ...c, amount: -bond };
          return c;
        });
      }
      if (key === "deposit") {
        next.costs = next.costs.map((c) =>
          c.key === "deposit"
            ? { ...c, amount: value as number }
            : c.key === "transferBalance"
              ? { ...c, amount: next.bidPrice - (value as number) }
              : c,
        );
      }
      return next;
    });
  }

  function updateCost(key: string, amount: number) {
    setDeal((d) => ({
      ...d,
      costs: d.costs.map((c) => (c.key === key ? { ...c, amount } : c)),
    }));
  }

  async function saveDeal() {
    setSaving(true);
    setSaveError(null);
    setSavedSlug(null);
    const payload = {
      ...deal,
      slug: slugify(deal.name),
      ownCapital: deal.ownCapital ?? output.ownCashBeforeTransfer,
    };
    try {
      const res = await fetch("/api/deals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok && !json.ok) {
        setSaveError(json.error ?? json.hint ?? "Save failed");
        return;
      }
      setSavedSlug(json.slug);
      if (json.storage === "local") {
        setSaveError(null);
      }
    } catch {
      setSaveError("Network error — check Supabase tables are created");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-6">
        <FieldGroup title="Property">
          <TextField
            label="Property name"
            value={deal.name}
            onChange={(v) => updateField("name", v)}
          />
          <TextField
            label="Address (optional)"
            value={deal.address ?? ""}
            onChange={(v) => updateField("address", v)}
          />
        </FieldGroup>
        <FieldGroup title="Purchase">
          <Field label="Bid / purchase price" value={deal.bidPrice} onChange={(v) => updateField("bidPrice", v)} />
          <Field label="VAT rate (0 or 0.15)" value={deal.vatRate} step={0.01} onChange={(v) => updateField("vatRate", v)} />
          <Field label="Deposit" value={deal.deposit} onChange={(v) => updateField("deposit", v)} />
        </FieldGroup>
        <FieldGroup title="Capital & dates">
          <Field label="Own capital (R)" value={deal.ownCapital ?? output.ownCashBeforeTransfer} onChange={(v) => updateField("ownCapital", v)} />
          <Field label="Borrowed / bond (R)" value={deal.borrowedCapital ?? deal.bidPrice - deal.deposit} onChange={(v) => updateField("borrowedCapital", v)} />
          <DateField label="Entry date (auction / win)" value={deal.entryDate ?? ""} onChange={(v) => updateField("entryDate", v)} />
          <DateField label="Exit date (sale / transfer)" value={deal.exitDate ?? ""} onChange={(v) => updateField("exitDate", v)} />
        </FieldGroup>
        <FieldGroup title="Exit & income">
          <Field label="Market value (sale price)" value={deal.marketValue} onChange={(v) => updateField("marketValue", v)} />
          <Field label="Rental income / month" value={deal.rentalIncome} onChange={(v) => updateField("rentalIncome", v)} />
        </FieldGroup>
        <FieldGroup title="Monthly holding costs">
          <Field label="Levies / month" value={deal.monthlyLevy} onChange={(v) => updateField("monthlyLevy", v)} />
          <Field label="Rates / month" value={deal.monthlyRates} onChange={(v) => updateField("monthlyRates", v)} />
          <Field label="Bond interest rate" value={deal.bondRate} step={0.01} onChange={(v) => updateField("bondRate", v)} />
          <Field label="Bond term (months)" value={deal.bondTermMonths} onChange={(v) => updateField("bondTermMonths", v)} />
        </FieldGroup>
        <FieldGroup title="Extra costs (interim / immediate)">
          {deal.costs
            .filter((c) => ["rates", "levies", "builder", "facilitator"].includes(c.key))
            .map((c) => (
              <Field key={c.key} label={c.label} value={c.amount} onChange={(v) => updateCost(c.key, v)} />
            ))}
        </FieldGroup>
      </div>

      <div className="sticky top-24 h-fit space-y-4 rounded-2xl border border-brand/30 bg-[#12121a] p-6 lg:p-8">
        <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold">Live results</h2>
        <ResultRow label="All-in cost" value={formatZAR(output.totalAllInCost)} large />
        <ResultRow label="Gross profit" value={formatZAR(output.grossProfit)} accent={output.grossProfit >= 0 ? "green" : "red"} large />
        <ResultRow label="Monthly cashflow" value={formatZAR(output.monthlyCashflow)} accent={output.monthlyCashflow >= 0 ? "green" : "red"} />
        <hr className="border-white/10" />
        <ResultRow label="Immediate (own cash)" value={formatZAR(output.phaseTotals.immediate)} />
        <ResultRow label="Interim (own cash)" value={formatZAR(output.phaseTotals.interim)} />
        <ResultRow label="Transfer phase" value={formatZAR(output.phaseTotals.transfer)} />
        <hr className="border-white/10" />
        <ResultRow label="ROI (rental)" value={formatPercent(output.roiRental)} />
        {output.annualisedRoiOwnCapital != null && (
          <ResultRow
            label={`Annualised ROI on own capital${output.holdingDays ? ` (${output.holdingDays}d)` : ""}`}
            value={formatPercent(output.annualisedRoiOwnCapital)}
            accent="green"
          />
        )}
        <ResultRow label="Cap rate" value={formatPercent(output.capRate)} />

        <button
          type="button"
          onClick={saveDeal}
          disabled={saving}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-4 font-semibold text-white transition hover:bg-brand-bright disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
          {saving ? "Saving…" : "Save deal"}
        </button>
        {saveError && <p className="text-sm text-red-400">{saveError}</p>}
        {savedSlug && (
          <p className="text-sm text-emerald-400">
            Saved.{" "}
            <Link href={`/portfolio/${savedSlug}`} className="underline">
              View deal →
            </Link>
          </p>
        )}
        <p className="text-xs text-white/40">
          Saved on this computer. Cloud sync switches on once Supabase is set up on /setup.
        </p>
      </div>
    </div>
  );
}

function FieldGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#12121a] p-5">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">{title}</h3>
      <div className="mt-4 space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, value, onChange, step = 1 }: { label: string; value: number; onChange: (v: number) => void; step?: number }) {
  return (
    <label className="block">
      <span className="text-sm text-white/60">{label}</span>
      <input
        type="number"
        value={value}
        step={step}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="mt-1 w-full rounded-lg border border-white/10 bg-[#1a1a24] px-4 py-3 font-mono text-white outline-none focus:border-brand"
      />
    </label>
  );
}

function TextField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm text-white/60">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-white/10 bg-[#1a1a24] px-4 py-3 text-white outline-none focus:border-brand"
      />
    </label>
  );
}

function DateField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm text-white/60">{label}</span>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-white/10 bg-[#1a1a24] px-4 py-3 text-white outline-none focus:border-brand"
      />
    </label>
  );
}

function ResultRow({ label, value, large, accent }: { label: string; value: string; large?: boolean; accent?: "green" | "red" }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-sm text-white/50">{label}</span>
      <span className={`font-mono font-semibold tabular-nums ${large ? "text-xl" : "text-sm"} ${accent === "green" ? "text-emerald-400" : accent === "red" ? "text-red-400" : "text-white"}`}>
        {value}
      </span>
    </div>
  );
}
