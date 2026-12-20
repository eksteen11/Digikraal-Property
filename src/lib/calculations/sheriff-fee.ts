export function sheriffFee(bidPrice: number): number {
  return Math.min(
    40000,
    Math.max(
      3000,
      0.06 * Math.min(bidPrice, 100000) +
        0.035 * Math.min(Math.max(bidPrice - 100000, 0), 300000) +
        0.015 * Math.max(bidPrice - 400000, 0),
    ),
  );
}
