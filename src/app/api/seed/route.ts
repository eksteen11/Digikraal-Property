import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { seedDeals } from "@/lib/seed-data";

export async function POST() {
  const supabase = createServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 500 },
    );
  }

  const results = [];

  for (const deal of seedDeals) {
    const { data: existing } = await supabase
      .from("deals")
      .select("id")
      .eq("slug", deal.slug)
      .maybeSingle();

    if (existing) {
      results.push({ slug: deal.slug, status: "skipped" });
      continue;
    }

    const { data: row, error } = await supabase
      .from("deals")
      .insert({
        slug: deal.slug,
        name: deal.name,
        address: deal.address,
        status: deal.status,
        bid_price: deal.bidPrice,
        vat_rate: deal.vatRate,
        deposit: deal.deposit,
        market_value: deal.marketValue,
        rental_income: deal.rentalIncome,
        monthly_levy: deal.monthlyLevy,
        monthly_rates: deal.monthlyRates,
        bond_rate: deal.bondRate,
        bond_term_months: deal.bondTermMonths,
        capital_growth_rate: deal.capitalGrowthRate,
        own_capital: deal.ownCapital,
        borrowed_capital: deal.borrowedCapital,
        entry_date: deal.entryDate ?? null,
        exit_date: deal.exitDate ?? null,
        notes: deal.notes,
        inputs: deal,
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message, hint: "Run supabase/migrations/001_deals_schema.sql in SQL Editor first" },
        { status: 500 },
      );
    }

    const lineItems = deal.costs.map((c, i) => ({
      deal_id: row.id,
      row_number: i + 1,
      label: c.label,
      amount: c.amount,
      phase: c.phase ?? null,
      funding: c.funding ?? null,
      is_formula: c.isFormula ?? false,
      sort_order: i,
    }));

    await supabase.from("deal_line_items").insert(lineItems);
    results.push({ slug: deal.slug, status: "created" });
  }

  return NextResponse.json({ ok: true, results });
}
