import type { DealInput } from "@/types/deal";

const KEY = "digikraal-property-deals";

export function getLocalDeals(): DealInput[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as DealInput[];
  } catch {
    return [];
  }
}

export function saveLocalDeal(deal: DealInput): void {
  const existing = getLocalDeals().filter((d) => d.slug !== deal.slug);
  existing.unshift(deal);
  localStorage.setItem(KEY, JSON.stringify(existing));
}
