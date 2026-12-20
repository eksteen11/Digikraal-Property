export function bondRegistrationCosts(bidPrice: number): number {
  return Math.round((bidPrice * 0.012 + 9000) * 1.15);
}
