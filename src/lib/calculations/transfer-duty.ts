/** SARS transfer duty 2025/26 — zero if VAT transaction */
export function transferDuty(bidPrice: number, vatRate: number): number {
  if (vatRate > 0) return 0;
  const p = bidPrice;
  if (p <= 1_210_000) return 0;
  if (p <= 1_663_800) return (p - 1_210_000) * 0.03;
  if (p <= 2_329_300) return 13_614 + (p - 1_663_800) * 0.06;
  if (p <= 2_994_800) return 53_544 + (p - 2_329_300) * 0.08;
  if (p <= 13_310_000) return 106_784 + (p - 2_994_800) * 0.11;
  return 1_241_456 + (p - 13_310_000) * 0.13;
}
