import { describe, expect, it } from "vitest";
import { computeDeal, sheriffFee, transferDuty } from "../index";
import { chardonnay, goldenPond } from "@/lib/seed-data";

describe("formulas", () => {
  it("sheriff fee golden pond", () => {
    expect(sheriffFee(1_136_000)).toBe(27_540);
  });

  it("transfer duty chardonnay", () => {
    expect(transferDuty(1_480_000, 0)).toBe(8_100);
  });
});

describe("golden pond", () => {
  const o = computeDeal(goldenPond);
  it("total all-in cost", () => {
    expect(o.totalAllInCost).toBeCloseTo(1_450_408.84, 0);
  });
  it("gross profit", () => {
    expect(o.grossProfit).toBeCloseTo(349_591.16, 0);
  });
  it("monthly cashflow", () => {
    expect(o.monthlyCashflow).toBe(2_897);
  });
  it("immediate cashflow phase", () => {
    expect(o.phaseTotals.immediate).toBe(206_140);
  });
});

describe("chardonnay", () => {
  const o = computeDeal(chardonnay);
  it("total all-in cost", () => {
    expect(o.totalAllInCost).toBe(1_823_392);
  });
  it("gross profit", () => {
    expect(o.grossProfit).toBe(256_608);
  });
  it("immediate cashflow phase", () => {
    expect(o.phaseTotals.immediate).toBe(286_000);
  });
  it("interim cashflow phase", () => {
    expect(o.phaseTotals.interim).toBe(54_318);
  });
});

describe("annualised ROI", () => {
  it("computes for golden pond", () => {
    const o = computeDeal(goldenPond);
    expect(o.annualisedRoiOwnCapital).not.toBeNull();
    expect(o.holdingDays).toBeGreaterThan(0);
  });
});
