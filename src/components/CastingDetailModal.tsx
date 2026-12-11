"use client";

import React, { useEffect } from "react";
import {
  X,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Award,
  Layers,
  Gauge,
  Calendar,
  Tag,
} from "lucide-react";
import { DiecastCasting } from "@/types/casting";
import { DiecastCardArt } from "@/components/DiecastCardArt";
import {
  formatInr,
  getRarityBadgeClasses,
  getSeriesBadgeClasses,
} from "@/lib/format";

interface CastingDetailModalProps {
  casting: DiecastCasting | null;
  isWishlisted: boolean;
  inCartQty: number;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (casting: DiecastCasting) => void;
}

export function CastingDetailModal({
  casting,
  isWishlisted,
  inCartQty,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: CastingDetailModalProps) {
  useEffect(() => {
    if (!casting) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [casting, onClose]);

  if (!casting) return null;

  const specs = [
    { label: "Series", value: casting.series, icon: Layers },
    { label: "Rarity Tier", value: casting.rarity, icon: Award },
    { label: "Release Year", value: String(casting.year), icon: Calendar },
    { label: "Condition", value: casting.condition, icon: ShieldCheck },
    { label: "Wheel Spec", value: casting.wheelType, icon: Gauge },
    { label: "Card Serial", value: casting.cardNumber, icon: Tag },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={casting.name}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0E1015] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Steel Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0E1015]/95 px-5 py-3.5 backdrop-blur">
          <div className="flex items-center gap-2">
            <span
              className={`rounded border px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider ${getSeriesBadgeClasses(
                casting.series
              )}`}
            >
              {casting.series}
            </span>
            <span
              className={`rounded border px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider ${getRarityBadgeClasses(
                casting.rarity
              )}`}
            >
              {casting.rarity}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail modal"
            className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 p-5 md:grid-cols-12 md:p-6">
          {/* Artwork & Collector Score */}
          <div className="md:col-span-6 space-y-4">
            <DiecastCardArt casting={casting} size="lg" />

            <div className="rounded-xl border border-white/10 bg-[#14171F] p-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="uppercase tracking-wider text-zinc-400">
                  Pit-Lane Collector Index
                </span>
                <span className="font-bold text-[#F59E0B]">
                  {casting.collectorScore} / 100
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E11D48] to-[#F59E0B]"
                  style={{ width: `${casting.collectorScore}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>Chassis: {casting.chassisMaterial}</span>
                <span>Scale 1:64</span>
              </div>
            </div>
          </div>

          {/* Info & Specs */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#F59E0B]">
                {casting.brand}
                {casting.sellerName ? ` • Seller: ${casting.sellerName}` : ""}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                {casting.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {casting.description}
              </p>

              {/* Spec Matrix */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {specs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="rounded-lg border border-white/10 bg-[#14171F] px-3 py-2"
                    >
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                        <Icon className="h-3 w-3 text-[#E11D48]" />
                        {spec.label}
                      </div>
                      <div className="mt-0.5 text-xs font-mono font-semibold text-zinc-100 truncate">
                        {spec.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Row */}
            <div className="border-t border-white/10 pt-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                    Verified Ask
                  </span>
                  <div className="font-mono text-2xl font-bold text-white">
                    {formatInr(casting.priceInr)}
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-400">
                  {casting.priceInr >= 5000
                    ? "Qualifies for Free Insured Shipping"
                    : "Blister-Safe Shipping Available"}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onAddToCart(casting)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#E11D48] px-4 py-3 text-sm font-mono font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#BE123C] active:scale-[0.99]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {inCartQty > 0
                    ? `Add Another (${inCartQty} in Garage)`
                    : "Add to Garage"}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(casting.id)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-mono uppercase tracking-wider transition-colors ${
                    isWishlisted
                      ? "border-[#E11D48]/60 bg-[#E11D48]/20 text-[#FB7185]"
                      : "border-white/15 bg-white/5 text-zinc-200 hover:border-white/30"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`}
                  />
                  {isWishlisted ? "Saved" : "Save"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
