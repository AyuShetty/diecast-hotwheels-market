"use client";

import React, { useState, useEffect } from "react";
import { X, PlusCircle, Sparkles } from "lucide-react";
import {
  DiecastCasting,
  LiveryStyle,
  RarityType,
  SeriesType,
  SilhouetteType,
  WheelType,
} from "@/types/casting";
import { DiecastCardArt } from "@/components/DiecastCardArt";

interface ListCastingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateCasting: (casting: DiecastCasting) => void;
}

const SILHOUETTE_OPTIONS: { value: SilhouetteType; label: string }[] = [
  { value: "gt3rs", label: "Porsche 911 GT3 RS" },
  { value: "skyline-r34", label: "Nissan Skyline GT-R R34" },
  { value: "supra-mk4", label: "Toyota Supra MK4" },
  { value: "ferrari-f40", label: "Ferrari F40" },
  { value: "rx7-fd", label: "Mazda RX-7 FD" },
  { value: "mclaren-f1", label: "McLaren F1 GTR" },
  { value: "countach", label: "Lamborghini Countach" },
  { value: "bmw-e30", label: "BMW M3 E30" },
  { value: "nsx-r", label: "Honda NSX-R" },
  { value: "datsun-510", label: "Datsun 510 Wagon" },
];

const PAINT_SWATCHES = [
  { label: "Racing Red", primary: "#E11D48", secondary: "#18181B", accent: "#F59E0B" },
  { label: "Championship Gold", primary: "#D97706", secondary: "#1F2937", accent: "#FEF3C7" },
  { label: "Midnight Purple", primary: "#5B21B6", secondary: "#A78BFA", accent: "#F59E0B" },
  { label: "Gulf Heritage", primary: "#38BDF8", secondary: "#F97316", accent: "#F8FAFC" },
  { label: "British Green", primary: "#065F46", secondary: "#D1FAE5", accent: "#F59E0B" },
  { label: "Alpine White", primary: "#F4F4F5", secondary: "#18181B", accent: "#E11D48" },
];

export function ListCastingModal({
  isOpen,
  onClose,
  onCreateCasting,
}: ListCastingModalProps) {
  const [name, setName] = useState("");
  const [sellerName, setSellerName] = useState("Collector Pit-77");
  const [series, setSeries] = useState<SeriesType>("Car Culture");
  const [rarity, setRarity] = useState<RarityType>("Rare");
  const [year, setYear] = useState(2025);
  const [condition, setCondition] = useState("Mint / Carded");
  const [wheelType, setWheelType] = useState<WheelType>("Real Riders");
  const [priceInr, setPriceInr] = useState(2499);
  const [silhouette, setSilhouette] = useState<SilhouetteType>("skyline-r34");
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [livery, setLivery] = useState<LiveryStyle>("racing-stripes");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const swatch = PAINT_SWATCHES[swatchIdx];

  const previewCasting: DiecastCasting = {
    id: "preview",
    name: name.trim() || "Custom 1:64 Collector Casting",
    brand: `Hot Wheels ${series === "Mainline" ? "Mainline" : "Collector"}`,
    series,
    rarity,
    year,
    condition,
    wheelType,
    priceInr: Number.isFinite(priceInr) && priceInr > 0 ? priceInr : 999,
    collectorScore:
      rarity === "Grail"
        ? 97
        : rarity === "Ultra Rare"
          ? 94
          : rarity === "Rare"
            ? 89
            : 82,
    cardNumber: `USR-${String(year).slice(-2)}`,
    paintFinish: `Spectraflame ${swatch.label}`,
    chassisMaterial:
      wheelType === "Real Riders" ? "Metal / Metal" : "Die-Cast Body",
    silhouette,
    primaryColor: swatch.primary,
    secondaryColor: swatch.secondary,
    accentColor: swatch.accent,
    livery,
    description:
      description.trim() ||
      "Verified community-listed 1:64 casting staged in the Pit-Lane marketplace.",
    isUserListing: true,
    sellerName: sellerName.trim() || "Pit-Lane Collector",
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter a casting model name.");
      return;
    }
    if (!priceInr || priceInr < 99) {
      setError("Minimum listing price is ₹99.");
      return;
    }
    setError("");
    const created: DiecastCasting = {
      ...previewCasting,
      id: `user-${Date.now()}`,
      cardNumber: `USR-${Math.floor(100 + Math.random() * 899)}`,
    };
    onCreateCasting(created);
    setName("");
    setDescription("");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="List a DieCast Casting"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0E1015] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0E1015]/95 px-5 py-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#F59E0B]" />
            <h2 className="font-display text-lg font-bold text-white">
              List a 1:64 Casting
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close list casting modal"
            className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 md:p-6">
          {/* Live Card Preview */}
          <div>
            <span className="mb-2 block text-[10px] font-mono uppercase tracking-widest text-zinc-400">
              Live Blister Card Preview
            </span>
            <DiecastCardArt casting={previewCasting} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Casting Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Nissan GT-R Nismo R32 (Spectraflame)"
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#E11D48] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Body Silhouette
              </label>
              <select
                value={silhouette}
                onChange={(e) =>
                  setSilhouette(e.target.value as SilhouetteType)
                }
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm text-white focus:border-[#E11D48] focus:outline-none"
              >
                {SILHOUETTE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Series
              </label>
              <select
                value={series}
                onChange={(e) => setSeries(e.target.value as SeriesType)}
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm text-white focus:border-[#E11D48] focus:outline-none"
              >
                <option value="RLC Exclusive">RLC Exclusive</option>
                <option value="Super Treasure Hunt">Super Treasure Hunt</option>
                <option value="Car Culture">Car Culture</option>
                <option value="Mainline">Mainline</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Rarity Tier
              </label>
              <select
                value={rarity}
                onChange={(e) => setRarity(e.target.value as RarityType)}
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm text-white focus:border-[#E11D48] focus:outline-none"
              >
                <option value="Grail">Grail</option>
                <option value="Ultra Rare">Ultra Rare</option>
                <option value="Rare">Rare</option>
                <option value="Uncommon">Uncommon</option>
                <option value="Common">Common</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Wheel Spec
              </label>
              <select
                value={wheelType}
                onChange={(e) => setWheelType(e.target.value as WheelType)}
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm text-white focus:border-[#E11D48] focus:outline-none"
              >
                <option value="Real Riders">Real Riders</option>
                <option value="5-Spoke">5-Spoke</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Release Year
              </label>
              <input
                type="number"
                min={1968}
                max={2027}
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm text-white focus:border-[#E11D48] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Ask Price (INR ₹) *
              </label>
              <input
                type="number"
                min={99}
                step={50}
                value={priceInr}
                onChange={(e) => setPriceInr(Number(e.target.value))}
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm font-mono text-white focus:border-[#E11D48] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm text-white focus:border-[#E11D48] focus:outline-none"
              >
                <option value="Mint / Acrylic Case">Mint / Acrylic Case</option>
                <option value="Mint / Protector">Mint / Protector</option>
                <option value="Mint / Carded">Mint / Carded</option>
                <option value="Near Mint / Carded">Near Mint / Carded</option>
                <option value="Loose / Mint">Loose / Mint</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Livery Style
              </label>
              <select
                value={livery}
                onChange={(e) => setLivery(e.target.value as LiveryStyle)}
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm text-white focus:border-[#E11D48] focus:outline-none"
              >
                <option value="racing-stripes">Racing Stripes</option>
                <option value="solid-spectraflame">Solid Spectraflame</option>
                <option value="carbon-hood">Carbon Hood</option>
                <option value="jdm-tuner">JDM Tuner Slash</option>
                <option value="gulf-heritage">Gulf Heritage</option>
                <option value="twin-stripe">Twin Stripe</option>
                <option value="dtm-tri-stripe">DTM Tri-Stripe</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Paint Finish Swatch
              </label>
              <div className="flex flex-wrap gap-2">
                {PAINT_SWATCHES.map((sw, idx) => (
                  <button
                    key={sw.label}
                    type="button"
                    onClick={() => setSwatchIdx(idx)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-mono transition-colors ${
                      swatchIdx === idx
                        ? "border-[#F59E0B] bg-[#F59E0B]/15 text-white"
                        : "border-white/10 bg-[#14171F] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-white/30"
                      style={{ backgroundColor: sw.primary }}
                    />
                    {sw.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Seller Handle
              </label>
              <input
                type="text"
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm text-white focus:border-[#E11D48] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-mono uppercase tracking-wider text-zinc-400">
                Collector Notes / Provenance
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe card corners, protector included, or base stamp details..."
                className="w-full rounded-lg border border-white/15 bg-[#14171F] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#E11D48] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-mono text-[#FB7185]">{error}</p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E11D48] px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-white hover:bg-[#BE123C]"
            >
              <PlusCircle className="h-4 w-4" />
              Publish to Pit-Lane
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
