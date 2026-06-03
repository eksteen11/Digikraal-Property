import type { DealInput, DealOutput, PayablePhase } from "@/types/deal";
import { annualisedRoiOnOwnCapital } from "./capital-roi";
import { bondRegistrationCosts } from "./bond-costs";
import { bondPmt } from "./bond-pmt";
import { sheriffFee } from "./sheriff-fee";
import { transferAttorneyFee } from "./transfer-attorney";
import { transferDuty } from "./transfer-duty";
import { differenceInDays, parseISO } from "date-fns";

export function vatExclPrice(bidPrice: number, vatRate: number): number {
  return vatRate === 0 ? bidPrice : bidPrice / (1 + vatRate);
}

export function computeDeal(input: DealInput): DealOutput {
  const vatExcl = vatExclPrice(input.bidPrice, input.vatRate);
  const lineSum = input.costs
    .filter((c) => c.inAllInCost !== false)
    .reduce((s, c) => s + c.amount, 0);
  const totalAllInCost = lineSum - vatExcl;

  const grossProfit = input.marketValue - totalAllInCost;
  const equity = grossProfit;

  const bondPrincipal =
    input.bondAmountOverride ?? vatExcl;
  const pmt = bondPmt(
    input.bondRate,
    input.bondTermMonths,
    bondPrincipal,
  );
  const monthlyCosts =
    pmt + input.monthlyLevy + input.monthlyRates;
  const monthlyCashflow = input.rentalIncome - monthlyCosts;

  const roiRental =
    totalAllInCost > 0
      ? (input.rentalIncome * 12) / totalAllInCost
      : 0;

  const cashInvested = totalAllInCost - bondPrincipal;
  const cap =
    input.capitalGrowthRate > 1
      ? input.capitalGrowthRate / 100
      : input.capitalGrowthRate;
  const roiCashInvested =
    cashInvested > 0
      ? ((monthlyCashflow * 12) + totalAllInCost * cap) / cashInvested
      : 0;

  const noi =
    (input.rentalIncome - input.monthlyLevy - input.monthlyRates) * 12;
  const capRate = totalAllInCost > 0 ? noi / totalAllInCost : 0;
  const dscr = pmt > 0 ? noi / (pmt * 12) : 0;
  const breakEvenOccupancy =
    input.rentalIncome > 0 ? monthlyCosts / input.rentalIncome : 0;

  const phaseTotals: Record<PayablePhase, number> = {
    immediate: 0,
    interim: 0,
    transfer: 0,
  };
  for (const c of input.costs) {
    if (c.phase && c.amount > 0) {
      phaseTotals[c.phase] += c.amount;
    }
  }

  const ownCashBeforeTransfer =
    phaseTotals.immediate + phaseTotals.interim;

  const ownCapital =
    input.ownCapital ?? ownCashBeforeTransfer;
  const annualisedRoiOwnCapital = annualisedRoiOnOwnCapital(
    ownCapital,
    grossProfit,
    input.entryDate,
    input.exitDate,
  );

  let holdingDays: number | null = null;
  if (input.entryDate && input.exitDate) {
    const d = differenceInDays(
      parseISO(input.exitDate),
      parseISO(input.entryDate),
    );
    holdingDays = d > 0 ? d : null;
  }

  return {
    vatExclPrice: vatExcl,
    sheriffFee: sheriffFee(input.bidPrice),
    transferDuty: transferDuty(input.bidPrice, input.vatRate),
    transferAttorneyFee: transferAttorneyFee(vatExcl, input.vatRate),
    bondCosts: bondRegistrationCosts(input.bidPrice),
    totalAllInCost,
    grossProfit,
    equity,
    bondPmt: pmt,
    monthlyCosts,
    monthlyCashflow,
    roiRental,
    roiCashInvested,
    capRate,
    dscr,
    breakEvenOccupancy,
    phaseTotals,
    ownCashBeforeTransfer,
    annualisedRoiOwnCapital,
    holdingDays,
  };
}

export {
  sheriffFee,
  transferDuty,
  transferAttorneyFee,
  bondRegistrationCosts,
  bondPmt,
};
