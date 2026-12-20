function groupThousands(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function formatZAR(amount: number, compact = false): string {
  const sign = amount < 0 ? "−" : "";
  const n = Math.abs(Math.round(amount));
  if (compact && n >= 1_000_000) {
    return `${sign}R ${(n / 1_000_000).toFixed(2)}m`;
  }
  return `${sign}R ${groupThousands(n)}`;
}

export function formatPercent(value: number, decimals = 1): string {
  return `${(value * 100).toFixed(decimals)}%`;
}
