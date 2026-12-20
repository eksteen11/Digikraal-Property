import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Gavel,
  Hammer,
  Home,
  Landmark,
  Megaphone,
  Wallet,
} from "lucide-react";

const steps = [
  {
    icon: Gavel,
    title: "Buy below market",
    body: "Sheriff auctions, bank repos, deceased estates — bid under true value.",
  },
  {
    icon: Wallet,
    title: "10% deposit + immediate costs",
    body: "Deposit, sheriff fees, facilitator — paid in own cash on day of sale.",
  },
  {
    icon: Landmark,
    title: "Settle rates & levies",
    body: "Clear municipality arrears and body corporate levies before transfer.",
  },
  {
    icon: Hammer,
    title: "Improve the asset",
    body: "Painting, structural fixes, keys, utilities — make it market-ready.",
  },
  {
    icon: Home,
    title: "Bond & proof of funds",
    body: "Secure financing within days; balance payable on transfer (bond or cash).",
  },
  {
    icon: Camera,
    title: "Professional marketing",
    body: "Photos, drone, video — premium Property24 listing and agency reach.",
  },
  {
    icon: Megaphone,
    title: "Sell or rent",
    body: "Back-to-back sale before transfer, or register and rent if needed.",
  },
];

export default function HowItWorksPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-syne)] text-4xl font-bold sm:text-5xl">
        How it works
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-white/60">
        Our playbook: acquire distressed property, fix the numbers, exit fast with
        transparent cashflow in three phases — immediate, interim, and transfer.
      </p>

      <div className="relative mt-16">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-brand via-brand/30 to-transparent md:left-8 md:block" />
        <div className="space-y-8">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="relative flex gap-6 md:gap-10 md:pl-16"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/20 text-brand md:absolute md:left-0">
                <step.icon className="h-6 w-6" />
              </div>
              <div className="flex-1 rounded-2xl border border-white/10 bg-[#12121a] p-6 md:p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-brand">
                  Step {i + 1}
                </span>
                <h2 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-bold">
                  {step.title}
                </h2>
                <p className="mt-3 text-white/60">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 rounded-2xl border border-brand/30 bg-brand/10 p-8 text-center">
        <p className="text-lg text-white/80">
          See real numbers from Golden Pond and Chardonnay in our portfolio.
        </p>
        <Link
          href="/portfolio"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 font-semibold text-white hover:bg-brand-bright"
        >
          View portfolio
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
