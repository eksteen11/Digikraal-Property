import { NextResponse } from "next/server";
import { z } from "zod";
import { listFileDeals, saveFileDeal } from "@/lib/file-deals";
import { slugify } from "@/lib/slugify";
import { createServerClient } from "@/lib/supabase/server";
import type { DealInput } from "@/types/deal";

const dealSchema = z.object({
  slug: z.string().optional(),
  name: z.string().min(1),
  address: z.string().optional(),
  status: z
    .enum(["prospect", "acquired", "improving", "listed", "sold", "rented"])
    .default("prospect"),
  bidPrice: z.number(),
  vatRate: z.number(),
  deposit: z.number(),
  marketValue: z.number(),
  rentalIncome: z.number(),
  monthlyLevy: z.number(),
  monthlyRates: z.number(),
  bondRate: z.number(),
  bondTermMonths: z.number(),
  capitalGrowthRate: z.number(),
  ownCapital: z.number().optional(),
  borrowedCapital: z.number().optional(),
  entryDate: z.string().optional(),
  exitDate: z.string().optional(),
  notes: z.string().optional(),
  costs: z.array(
    z.object({
      key: z.string(),
      label: z.string(),
      amount: z.number(),
      phase: z.enum(["immediate", "interim", "transfer"]).optional(),
      funding: z.enum(["own_cash", "bond", "sale_proceeds"]).optional(),
      isFormula: z.boolean().optional(),
      inAllInCost: z.boolean().optional(),
    }),
  ),
});

export async function GET() {
  const supabase = createServerClient();
  if (!supabase) {
    return NextResponse.json({
      deals: listFileDeals().map((d) => ({
        slug: d.slug,
        name: d.name,
        status: d.status,
        market_value: d.marketValue,
        bid_price: d.bidPrice,
      })),
      storage: "local",
    });
  }
  const { data, error } = await supabase
    .from("deals")
    .select("slug, name, status, market_value, bid_price, inputs, created_at")
    .order("created_at", { ascending: false });
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ deals: data });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = dealSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const input = parsed.data as DealInput;
  const deal: DealInput = {
    ...input,
    slug: input.slug || slugify(input.name),
  };

  const supabase = createServerClient();
  if (!supabase) {
    const localSlug = saveFileDeal(deal);
    return NextResponse.json({
      ok: true,
      slug: localSlug,
      storage: "local",
      message:
        "Saved on this computer (Supabase tables not set up yet). Your deals still work in the app.",
    });
  }

  let slug = deal.slug;
  const { data: clash } = await supabase
    .from("deals")
    .select("slug")
    .eq("slug", slug)
    .maybeSingle();
  if (clash) slug = `${slug}-${Date.now()}`;

  const { data: row, error } = await supabase
    .from("deals")
    .insert({
      slug,
      name: deal.name,
      address: deal.address ?? null,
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
      own_capital: deal.ownCapital ?? null,
      borrowed_capital: deal.borrowedCapital ?? null,
      entry_date: deal.entryDate ?? null,
      exit_date: deal.exitDate ?? null,
      notes: deal.notes ?? null,
      inputs: deal,
    })
    .select("id, slug")
    .single();

  if (error) {
    const slug = saveFileDeal(deal);
    return NextResponse.json({
      ok: true,
      slug,
      storage: "local",
      message:
        "Saved on this computer (Supabase tables not set up yet). Your deals still work in the app.",
    });
  }

  await supabase.from("deal_line_items").delete().eq("deal_id", row.id);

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
  if (lineItems.length) {
    await supabase.from("deal_line_items").insert(lineItems);
  }

  return NextResponse.json({ ok: true, slug: row.slug, id: row.id });
}
