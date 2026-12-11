"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  ShoppingBag,
  PlusCircle,
  Heart,
  SlidersHorizontal,
  Flame,
  ShieldCheck,
  Sparkles,
  X,
  Gauge,
  Trophy,
  RotateCcw,
} from "lucide-react";
import { INITIAL_CASTINGS } from "@/data/castings";
import {
  CartItem,
  DiecastCasting,
  RarityType,
  SeriesType,
  SortOption,
} from "@/types/casting";
import { CastingCard } from "@/components/CastingCard";
import { CastingDetailModal } from "@/components/CastingDetailModal";
import { GarageDrawer } from "@/components/GarageDrawer";
import { ListCastingModal } from "@/components/ListCastingModal";
import { DiecastCardArt } from "@/components/DiecastCardArt";
import { formatInr } from "@/lib/format";
import { useLocalStorage } from "@/lib/useLocalStorage";

const STORAGE_CART_KEY = "pitlane_hw_cart_v1";
const STORAGE_WISHLIST_KEY = "pitlane_hw_wishlist_v1";
const STORAGE_LISTINGS_KEY = "pitlane_hw_custom_listings_v1";

const EMPTY_LISTINGS: DiecastCasting[] = [];
const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: string[] = [];

const SERIES_FILTERS: ("All" | SeriesType)[] = [
  "All",
  "RLC Exclusive",
  "Super Treasure Hunt",
  "Car Culture",
  "Mainline",
];

const RARITY_FILTERS: ("All" | RarityType)[] = [
  "All",
  "Grail",
  "Ultra Rare",
  "Rare",
  "Uncommon",
  "Common",
];

export function MarketplaceClient() {
  const [customListings, setCustomListings] = useLocalStorage<DiecastCasting[]>(
    STORAGE_LISTINGS_KEY,
    EMPTY_LISTINGS
  );
  const [cart, setCart] = useLocalStorage<CartItem[]>(
    STORAGE_CART_KEY,
    EMPTY_CART
  );
  const [wishlist, setWishlist] = useLocalStorage<string[]>(
    STORAGE_WISHLIST_KEY,
    EMPTY_WISHLIST
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeries, setSelectedSeries] = useState<"All" | SeriesType>("All");
  const [selectedRarity, setSelectedRarity] = useState<"All" | RarityType>("All");
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const [inspectedCasting, setInspectedCasting] = useState<DiecastCasting | null>(null);
  const [isGarageOpen, setIsGarageOpen] = useState(false);
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 2600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const allCastings = useMemo(
    () => [...customListings, ...INITIAL_CASTINGS],
    [customListings]
  );

  const filteredCastings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = allCastings.filter((item) => {
      if (selectedSeries !== "All" && item.series !== selectedSeries) return false;
      if (selectedRarity !== "All" && item.rarity !== selectedRarity) return false;
      if (wishlistOnly && !wishlist.includes(item.id)) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.series.toLowerCase().includes(q) ||
        item.rarity.toLowerCase().includes(q) ||
        item.paintFinish.toLowerCase().includes(q) ||
        item.cardNumber.toLowerCase().includes(q) ||
        item.wheelType.toLowerCase().includes(q) ||
        String(item.year).includes(q)
      );
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.priceInr - b.priceInr);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.priceInr - a.priceInr);
        break;
      case "year-desc":
        sorted.sort((a, b) => b.year - a.year || b.collectorScore - a.collectorScore);
        break;
      case "score-desc":
        sorted.sort((a, b) => b.collectorScore - a.collectorScore);
        break;
      case "featured":
      default:
        break;
    }
    return sorted;
  }, [allCastings, searchQuery, selectedSeries, selectedRarity, wishlistOnly, wishlist, sortBy]);

  const totalCartItems = cart.reduce((acc, it) => acc + it.quantity, 0);
  const grailCount = allCastings.filter(
    (c) => c.rarity === "Grail" || c.rarity === "Ultra Rare"
  ).length;
  const realRiderCount = allCastings.filter(
    (c) => c.wheelType === "Real Riders"
  ).length;

  function handleToggleWishlist(id: string) {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleAddToCart(casting: DiecastCasting) {
    setCart((prev) => {
      const idx = prev.findIndex((it) => it.casting.id === casting.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { casting, quantity: 1 }];
    });
    setToastMsg(`Staged ${casting.name} in Garage`);
  }

  function handleUpdateQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((it) =>
          it.casting.id === id
            ? { ...it, quantity: Math.max(0, it.quantity + delta) }
            : it
        )
        .filter((it) => it.quantity > 0)
    );
  }

  function handleRemoveFromCart(id: string) {
    setCart((prev) => prev.filter((it) => it.casting.id !== id));
  }

  function handleClearCart() {
    setCart([]);
  }

  function handleCreateCasting(newCasting: DiecastCasting) {
    setCustomListings((prev) => [newCasting, ...prev]);
    setToastMsg(`Published ${newCasting.name} to Pit-Lane`);
  }

  function resetFilters() {
    setSearchQuery("");
    setSelectedSeries("All");
    setSelectedRarity("All");
    setWishlistOnly(false);
    setSortBy("featured");
  }

  const spotlightCasting = INITIAL_CASTINGS[0];

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-zinc-100">
      {/* Top Pit-Lane Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0B0E]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#E11D48] to-[#9F1239] shadow-[0_0_20px_rgba(225,29,72,0.35)]">
              <Gauge className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
                  PITLANE // 1:64
                </span>
                <span className="hidden rounded border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[#FBBF24] sm:inline-block">
                  DieCast Market
                </span>
              </div>
              <p className="hidden text-[11px] font-mono text-zinc-400 sm:block">
                Verified HotWheels RLC • STH • Car Culture Vault
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setWishlistOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-mono transition-colors ${
                wishlistOnly
                  ? "border-[#E11D48]/60 bg-[#E11D48]/15 text-[#FB7185]"
                  : "border-white/15 bg-[#14171F] text-zinc-300 hover:border-white/30"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${wishlistOnly ? "fill-current" : ""}`}
              />
              <span className="hidden sm:inline">Saved</span>
              <span className="rounded bg-black/40 px-1.5 py-0.5 text-[10px]">
                {wishlist.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsListModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F59E0B]/45 bg-[#F59E0B]/10 px-3 py-2 text-xs font-mono font-semibold text-[#FBBF24] transition-colors hover:bg-[#F59E0B]/20"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">List a Casting</span>
              <span className="sm:hidden">List</span>
            </button>

            <button
              type="button"
              onClick={() => setIsGarageOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#E11D48] px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider text-white transition-all hover:bg-[#BE123C]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Garage</span>
              <span className="rounded-full bg-black/35 px-1.5 py-0.5 text-[10px]">
                {totalCartItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Pit-Lane Banner */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#12151D] via-[#0D0F14] to-[#0A0B0E]">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#E11D48]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#F59E0B]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E11D48]/40 bg-[#E11D48]/10 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-[#FB7185]">
              <Flame className="h-3.5 w-3.5" />
              Motorsport Collector Pit-Lane
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.08]">
              1:64 DieCast Vault for{" "}
              <span className="bg-gradient-to-r from-[#F59E0B] via-[#FB7185] to-[#E11D48] bg-clip-text text-transparent">
                Grail Hunters
              </span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Curated Red Line Club exclusives, Super Treasure Hunts, and
              Car Culture Real Riders. Every casting arrives blister-checked,
              graded on collector score, and packed in rigid protectors.
            </p>

            {/* Telemetry Stats */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
              <div className="rounded-xl border border-white/10 bg-[#14171F]/80 p-3">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                  <Sparkles className="h-3 w-3 text-[#F59E0B]" />
                  Live Castings
                </div>
                <div className="mt-1 font-mono text-xl font-bold text-white">
                  {allCastings.length}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#14171F]/80 p-3">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                  <Trophy className="h-3 w-3 text-[#E11D48]" />
                  Grails / STH
                </div>
                <div className="mt-1 font-mono text-xl font-bold text-white">
                  {grailCount}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#14171F]/80 p-3">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" />
                  Real Riders
                </div>
                <div className="mt-1 font-mono text-xl font-bold text-white">
                  {realRiderCount}
                </div>
              </div>
            </div>
          </div>

          {/* Spotlight Card */}
          <div className="lg:col-span-5">
            <div
              onClick={() => setInspectedCasting(spotlightCasting)}
              className="cursor-pointer rounded-2xl border border-[#F59E0B]/30 bg-gradient-to-b from-[#171B24] to-[#0E1015] p-4 shadow-2xl transition-transform hover:-translate-y-0.5"
            >
              <div className="mb-2.5 flex items-center justify-between text-[11px] font-mono">
                <span className="uppercase tracking-widest text-[#F59E0B] font-semibold">
                  Paddock Spotlight // RLC
                </span>
                <span className="text-zinc-400">
                  Score {spotlightCasting.collectorScore}/100
                </span>
              </div>
              <DiecastCardArt casting={spotlightCasting} />
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-sm font-bold text-white">
                    {spotlightCasting.name}
                  </h2>
                  <p className="text-xs font-mono text-zinc-400">
                    {spotlightCasting.paintFinish}
                  </p>
                </div>
                <span className="font-mono text-base font-bold text-[#F59E0B]">
                  {formatInr(spotlightCasting.priceInr)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Search & Filter Controls */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-[#111319] p-4 sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Skyline, Porsche 911, Spectraflame, card #..."
                className="w-full rounded-xl border border-white/10 bg-[#0A0B0E] py-2.5 pl-10 pr-9 text-sm text-white placeholder:text-zinc-500 focus:border-[#E11D48] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-zinc-400 shrink-0" />
              <label htmlFor="sort-select" className="sr-only">
                Sort castings
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-xl border border-white/10 bg-[#0A0B0E] px-3 py-2.5 text-xs font-mono text-zinc-200 focus:border-[#E11D48] focus:outline-none"
              >
                <option value="featured">Sort: Featured Pit-Lane</option>
                <option value="price-asc">Price: Low to High (₹)</option>
                <option value="price-desc">Price: High to Low (₹)</option>
                <option value="year-desc">Release Year: Newest</option>
                <option value="score-desc">Collector Score: Highest</option>
              </select>
            </div>
          </div>

          {/* Series Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mr-1">
              Series:
            </span>
            {SERIES_FILTERS.map((series) => (
              <button
                key={series}
                type="button"
                onClick={() => setSelectedSeries(series)}
                className={`rounded-full border px-3 py-1 text-xs font-mono transition-colors ${
                  selectedSeries === series
                    ? "border-[#E11D48] bg-[#E11D48] text-white"
                    : "border-white/10 bg-[#0A0B0E] text-zinc-300 hover:border-white/25"
                }`}
              >
                {series}
              </button>
            ))}
          </div>

          {/* Rarity Pills & Result Count */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mr-1">
                Rarity:
              </span>
              {RARITY_FILTERS.map((rarity) => (
                <button
                  key={rarity}
                  type="button"
                  onClick={() => setSelectedRarity(rarity)}
                  className={`rounded-full border px-2.5 py-1 text-xs font-mono transition-colors ${
                    selectedRarity === rarity
                      ? "border-[#F59E0B] bg-[#F59E0B]/20 text-[#FBBF24]"
                      : "border-white/10 bg-[#0A0B0E] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                  }`}
                >
                  {rarity}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
              <span>
                Showing{" "}
                <strong className="text-white">{filteredCastings.length}</strong>{" "}
                of {allCastings.length}
              </span>
              {(searchQuery ||
                selectedSeries !== "All" ||
                selectedRarity !== "All" ||
                wishlistOnly) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[#FB7185] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Castings Grid */}
        {filteredCastings.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#111319]/60 py-16 text-center">
            <Gauge className="h-10 w-10 text-zinc-600" />
            <h3 className="mt-3 font-display text-lg font-bold text-white">
              No Castings Match Your Pit-Lane Filter
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Try clearing your series/rarity filters or list a custom casting.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-lg bg-[#E11D48] px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-white hover:bg-[#BE123C]"
            >
              Show All Castings
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCastings.map((casting) => {
              const cartItem = cart.find((c) => c.casting.id === casting.id);
              return (
                <CastingCard
                  key={casting.id}
                  casting={casting}
                  isWishlisted={wishlist.includes(casting.id)}
                  inCartQty={cartItem?.quantity ?? 0}
                  onToggleWishlist={handleToggleWishlist}
                  onInspect={setInspectedCasting}
                  onAddToCart={handleAddToCart}
                />
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-white/10 bg-[#090A0D] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs font-mono text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            PITLANE // 1:64 DieCast HotWheels Market — Insured Blister-Safe
            Collector Exchange
          </p>
          <p>Built by Ayush N Shetty • Next.js + TypeScript + Tailwind</p>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-[#F59E0B]/50 bg-[#14171F]/95 px-4 py-2.5 text-xs font-mono text-white shadow-xl backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
          {toastMsg}
        </div>
      )}

      {/* Modals & Drawers */}
      <CastingDetailModal
        casting={inspectedCasting}
        isWishlisted={
          inspectedCasting ? wishlist.includes(inspectedCasting.id) : false
        }
        inCartQty={
          inspectedCasting
            ? (cart.find((c) => c.casting.id === inspectedCasting.id)
                ?.quantity ?? 0)
            : 0
        }
        onClose={() => setInspectedCasting(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <GarageDrawer
        isOpen={isGarageOpen}
        items={cart}
        onClose={() => setIsGarageOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      <ListCastingModal
        isOpen={isListModalOpen}
        onClose={() => setIsListModalOpen(false)}
        onCreateCasting={handleCreateCasting}
      />
    </div>
  );
}
