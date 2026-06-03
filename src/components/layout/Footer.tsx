import Image from "next/image";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#12121a]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-blue.png"
            alt="Digikraal"
            width={36}
            height={36}
          />
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} Digikraal Property
          </p>
        </div>
        <p className="text-center text-xs text-white/40">
          Figures verified against acquisition spreadsheets · Not financial advice
        </p>
      </div>
    </footer>
  );
}
