export type DealStatus =
  | "prospect"
  | "acquired"
  | "improving"
  | "listed"
  | "sold"
  | "rented";

export type PayablePhase = "immediate" | "interim" | "transfer";
export type FundingType = "own_cash" | "bond" | "sale_proceeds";

export interface CostLine {
  key: string;
  label: string;
  amount: number;
  phase?: PayablePhase;
  funding?: FundingType;
  isFormula?: boolean;
  /** If false, line affects cashflow phase totals only (e.g. deposit, transfer balance) */
  inAllInCost?: boolean;
}

export interface DealInput {
  slug: string;
  name: string;
  address?: string;
  status: DealStatus;
  bidPrice: number;
  vatRate: number;
  deposit: number;
  marketValue: number;
  rentalIncome: number;
  monthlyLevy: number;
  monthlyRates: number;
  bondRate: number;
  bondTermMonths: number;
  capitalGrowthRate: number;
  costs: CostLine[];
  bondAmountOverride?: number;
  ownCapital?: number;
  borrowedCapital?: number;
  entryDate?: string;
  exitDate?: string;
  notes?: string;
}

export interface DealOutput {
  vatExclPrice: number;
  sheriffFee: number;
  transferDuty: number;
  transferAttorneyFee: number;
  bondCosts: number;
  totalAllInCost: number;
  grossProfit: number;
  equity: number;
  bondPmt: number;
  monthlyCosts: number;
  monthlyCashflow: number;
  roiRental: number;
  roiCashInvested: number;
  capRate: number;
  dscr: number;
  breakEvenOccupancy: number;
  phaseTotals: Record<PayablePhase, number>;
  ownCashBeforeTransfer: number;
  annualisedRoiOwnCapital: number | null;
  holdingDays: number | null;
}
