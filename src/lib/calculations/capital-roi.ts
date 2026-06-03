import { differenceInDays, parseISO } from "date-fns";

/** Simple annualised return on own capital over holding period */
export function annualisedRoiOnOwnCapital(
  ownCapital: number,
  profit: number,
  entryDate?: string,
  exitDate?: string,
): number | null {
  if (!ownCapital || ownCapital <= 0 || !entryDate || !exitDate) return null;
  const start = parseISO(entryDate);
  const end = parseISO(exitDate);
  const days = differenceInDays(end, start);
  if (days <= 0) return null;
  const years = days / 365.25;
  return profit / ownCapital / years;
}
