import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve } from "path";
import type { DealInput } from "@/types/deal";
import { seedDeals } from "@/lib/seed-data";

const DATA_DIR = resolve(process.cwd(), "data");
const DATA_FILE = resolve(DATA_DIR, "deals.json");

function readFile(): DealInput[] {
  try {
    if (!existsSync(DATA_FILE)) return [];
    return JSON.parse(readFileSync(DATA_FILE, "utf8")) as DealInput[];
  } catch {
    return [];
  }
}

function writeFile(deals: DealInput[]) {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(DATA_FILE, JSON.stringify(deals, null, 2), "utf8");
}

export function listFileDeals(): DealInput[] {
  const file = readFile();
  const slugs = new Set(file.map((d) => d.slug));
  return [...file, ...seedDeals.filter((s) => !slugs.has(s.slug))];
}

export function getFileDealBySlug(slug: string): DealInput | undefined {
  return readFile().find((d) => d.slug === slug) ?? seedDeals.find((d) => d.slug === slug);
}

export function saveFileDeal(deal: DealInput): string {
  const deals = readFile();
  const slug = deal.slug;
  const filtered = deals.filter((d) => d.slug !== slug);
  filtered.unshift(deal);
  writeFile(filtered);
  return slug;
}
