import type { DealInput } from "@/types/deal";
import { createServerClient } from "@/lib/supabase/server";
import {
  getFileDealBySlug,
  listFileDeals,
  saveFileDeal,
} from "@/lib/file-deals";
import { getDealBySlug as getSeedDeal, seedDeals } from "@/lib/seed-data";


function rowToDeal(row: Record<string, unknown>): DealInput {
  const inputs = row.inputs as DealInput | undefined;
  if (inputs?.costs?.length) return inputs;

  return {
    slug: String(row.slug),
    name: String(row.name),
    address: row.address ? String(row.address) : undefined,
    status: row.status as DealInput["status"],
    bidPrice: Number(row.bid_price),
    vatRate: Number(row.vat_rate),
    deposit: Number(row.deposit),
    marketValue: Number(row.market_value),
    rentalIncome: Number(row.rental_income),
    monthlyLevy: Number(row.monthly_levy),
    monthlyRates: Number(row.monthly_rates),
    bondRate: Number(row.bond_rate),
    bondTermMonths: Number(row.bond_term_months),
    capitalGrowthRate: Number(row.capital_growth_rate),
    ownCapital: row.own_capital != null ? Number(row.own_capital) : undefined,
    borrowedCapital:
      row.borrowed_capital != null ? Number(row.borrowed_capital) : undefined,
    entryDate: row.entry_date ? String(row.entry_date).slice(0, 10) : undefined,
    exitDate: row.exit_date ? String(row.exit_date).slice(0, 10) : undefined,
    notes: row.notes ? String(row.notes) : undefined,
    costs: [],
  };
}

export async function listDeals(): Promise<DealInput[]> {
  try {
    const supabase = createServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("deals")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data?.length) {
        const dbDeals = data.map((row) => rowToDeal(row));
        const slugs = new Set(dbDeals.map((d) => d.slug));
        return [
          ...dbDeals,
          ...seedDeals.filter((s) => !slugs.has(s.slug)),
        ];
      }
    }
  } catch {
    /* use file fallback */
  }
  return listFileDeals();
}

export async function fetchDealBySlug(
  slug: string,
): Promise<DealInput | undefined> {
  try {
    const supabase = createServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("deals")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (!error && data) return rowToDeal(data);
    }
  } catch {
    /* fall through */
  }
  return getFileDealBySlug(slug) ?? getSeedDeal(slug);
}

