import { DealCalculator } from "@/components/calculator/DealCalculator";

export default function CalculatorPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-syne)] text-4xl font-bold sm:text-5xl">
        Deal calculator
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-white/60">
        Model a new acquisition with the same formulas as our Excel spreadsheets —
        sheriff fees, transfer duty, bond costs, and ROI metrics update instantly.
      </p>
      <div className="mt-12">
        <DealCalculator />
      </div>
    </section>
  );
}
