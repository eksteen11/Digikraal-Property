export function transferAttorneyFee(vatExclPrice: number, vatRate: number): number {
  return Math.round((vatExclPrice * 0.015 + 15000) * (1 + vatRate));
}
