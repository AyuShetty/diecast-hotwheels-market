"use client";

import React from "react";
import { Heart, Plus, Eye, Award, Sparkles } from "lucide-react";
import { DiecastCasting } from "@/types/casting";
import { DiecastCardArt } from "@/components/DiecastCardArt";
import {
  formatInr,
  getRarityBadgeClasses,
  getSeriesBadgeClasses,
} from "@/lib/format";

interface CastingCardProps {
  casting: DiecastCasting;
  isWishlisted: boolean;
  inCartQty: number;
  onToggleWishlist: (id: string) => void;
  onInspect: (casting: DiecastCasting) => void;
  onAddToCart: (casting: DiecastCasting) => void;
}

export function CastingCard({
  casting,
  isWishlisted,
  inCartQty,
  onToggleWishlist,
  onInspect,
  onAddToCart,
}: CastingCardProps) {
  return (
    <article className="group relative flex flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-b from-[#14171F] to-[#0E1015] p-3.5 transition-all duration-300 hover:border-[#E11D48]/50 hover:shadow-[0_12px_32px_-12px_rgba(225,29,72,0.28)]">
      {/* Top Badges Row */}
      <div>
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center rounded border px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider ${getSeriesBadgeClasses(
                casting.series
              )}`}
            >
              {casting.series}
            </span>
            <span
              className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider ${getRarityBadgeClasses(
                casting.rarity
              )}`}
            >
              {casting.rarity}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleWishlist(casting.id)}
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors ${
              isWishlisted
                ? "border-[#E11D48]/60 bg-[#E11D48]/20 text-[#FB7185]"
                : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${isWishlisted ? "fill-current" : ""}`}
            />
          </button>
        </div>

        {/* Blister Card Art Preview (Clickable to inspect) */}
        <button
          type="button"
          onClick={() => onInspect(casting)}
          className="relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-lg"
        >
          <DiecastCardArt casting={casting} />
          <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0A0B0E]/90 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-white">
              <Eye className="h-3.5 w-3.5 text-[#F59E0B]" />
              Inspect Casting
            </span>
          </div>
        </button>

        {/* Title & Condition */}
        <div className="mt-3">
          {casting.isUserListing && (
            <div className="mb-1 inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-[#F59E0B]">
              <Sparkles className="h-3 w-3" />
              Pit-Lane Member Listing
            </div>
          )}
          <h3
            onClick={() => onInspect(casting)}
            className="cursor-pointer font-display text-base font-bold leading-snug text-zinc-100 transition-colors group-hover:text-white line-clamp-1"
          >
            {casting.name}
          </h3>
          <div className="mt-1 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>{casting.condition}</span>
            <span className="inline-flex items-center gap-1 text-[#F59E0B]">
              <Award className="h-3 w-3" />
              {casting.collectorScore}/100
            </span>
          </div>
        </div>
      </div>

      {/* Price & CTA Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
        <div>
          <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500">
            Ask Price
          </span>
          <span className="font-mono text-lg font-bold text-white">
            {formatInr(casting.priceInr)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(casting)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#E11D48] px-3 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#BE123C] active:scale-95"
        >
          <Plus className="h-3.5 w-3.5" />
          {inCartQty > 0 ? `In Garage (${inCartQty})` : "Add to Garage"}
        </button>
      </div>
    </article>
  );
}
