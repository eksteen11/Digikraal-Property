export function bondPmt(
  annualRate: number,
  termMonths: number,
  principal: number,
): number {
  const r = annualRate / 12;
  if (principal <= 0) return 0;
  if (r === 0) return Math.round(principal / termMonths);
  const factor = Math.pow(1 + r, termMonths);
  const payment = (principal * r * factor) / (factor - 1);
  return Math.round(Math.abs(payment));
}
