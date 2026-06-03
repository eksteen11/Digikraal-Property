"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/calculator", label: "Calculator" },
  { href: "/setup", label: "DB setup" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0f]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo-white.png"
            alt="Digikraal"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <div>
            <p className="font-[family-name:var(--font-syne)] text-sm font-bold tracking-wide text-white sm:text-base">
              Digikraal Property
            </p>
            <p className="text-[10px] text-white/50 sm:text-xs">
              Below-market property investment
            </p>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                pathname === l.href
                  ? "bg-brand/20 text-brand-bright"
                  : "text-white/70 hover:text-white",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/calculator"
          className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-bright glow-blue md:px-5"
        >
          Model a deal
        </Link>
      </div>
    </header>
  );
}
