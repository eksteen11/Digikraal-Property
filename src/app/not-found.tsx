import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-bright">
        404
      </p>
      <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
        We could not find that page
      </h1>
      <p className="mt-4 text-white/60">
        The link may be old, or the deal may have been renamed. The portfolio has
        everything we have on record.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/portfolio"
          className="rounded-xl bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-bright"
        >
          View portfolio
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-white/15 px-5 py-3 font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}
