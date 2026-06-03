import { DealCard } from "@/components/portfolio/DealCard";
import { listDeals } from "@/lib/deals";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const deals = await listDeals();
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-syne)] text-4xl font-bold sm:text-5xl">
        Portfolio
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-white/60">
        Historical acquisitions with full cost breakdown, cashflow phases, and
        return metrics — sourced from our deal spreadsheets.
      </p>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {deals.map((deal) => (
          <DealCard key={deal.slug} deal={deal} />
        ))}
      </div>
    </section>
  );
}
