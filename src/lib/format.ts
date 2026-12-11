import { RarityType, SeriesType } from "@/types/casting";

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getSeriesBadgeClasses(series: SeriesType): string {
  switch (series) {
    case "RLC Exclusive":
      return "bg-[#E11D48]/15 text-[#FB7185] border-[#E11D48]/45";
    case "Super Treasure Hunt":
      return "bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]/45";
    case "Car Culture":
      return "bg-zinc-200/10 text-zinc-200 border-zinc-400/35";
    case "Mainline":
      return "bg-sky-500/15 text-sky-300 border-sky-400/35";
  }
}

export function getRarityBadgeClasses(rarity: RarityType): string {
  switch (rarity) {
    case "Grail":
      return "bg-gradient-to-r from-[#F59E0B]/25 to-[#E11D48]/25 text-[#FDE68A] border-[#F59E0B]/60";
    case "Ultra Rare":
      return "bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]/40";
    case "Rare":
      return "bg-[#E11D48]/15 text-[#FDA4AF] border-[#E11D48]/40";
    case "Uncommon":
      return "bg-emerald-500/15 text-emerald-300 border-emerald-400/35";
    case "Common":
      return "bg-zinc-500/15 text-zinc-300 border-zinc-500/35";
  }
}
