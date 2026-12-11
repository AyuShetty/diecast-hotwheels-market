"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  CheckCircle2,
  Truck,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import { CartItem, OrderReceipt } from "@/types/casting";
import { DiecastCardArt } from "@/components/DiecastCardArt";
import { formatInr } from "@/lib/format";

interface GarageDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 5000;
const INSURED_SHIPPING_FEE = 199;

function buildOrderReceipt(
  buyerName: string,
  city: string,
  paymentMethod: string,
  items: CartItem[],
  subtotal: number,
  shipping: number,
  total: number
): OrderReceipt {
  const code = String(Date.now()).slice(-6);
  return {
    orderId: `HW-PIT-${code}`,
    buyerName,
    city,
    paymentMethod,
    items: items.map((it) => ({ ...it })),
    subtotal,
    shipping,
    total,
    timestamp: new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

export function GarageDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: GarageDrawerProps) {
  const [buyerName, setBuyerName] = useState("Ayush Shetty");
  const [city, setCity] = useState("Bengaluru");
  const [paymentMethod, setPaymentMethod] = useState("UPI Instant");
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.casting.priceInr * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : INSURED_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (!buyerName.trim() || !city.trim()) {
      setFormError("Please enter your collector name and delivery city.");
      return;
    }
    setFormError("");
    const order = buildOrderReceipt(
      buyerName.trim(),
      city.trim(),
      paymentMethod,
      items,
      subtotal,
      shipping,
      total
    );
    setReceipt(order);
    onClearCart();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Collector Garage Cart"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#0C0E13] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E11D48]/15 border border-[#E11D48]/40 text-[#E11D48]">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Pit-Lane Garage
              </h2>
              <p className="text-[11px] font-mono text-zinc-400">
                {totalCount} {totalCount === 1 ? "casting" : "castings"} staged
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close garage drawer"
            className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {receipt ? (
            <div className="space-y-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-emerald-300">
                    Pit-Stop Order Confirmed
                  </p>
                  <h3 className="font-display text-lg font-bold text-white">
                    {receipt.orderId}
                  </h3>
                </div>
              </div>

              <div className="space-y-2 rounded-lg border border-white/10 bg-[#0A0B0E]/80 p-3.5 text-xs font-mono">
                <div className="flex justify-between text-zinc-400">
                  <span>Collector</span>
                  <span className="text-zinc-100">{receipt.buyerName}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Destination</span>
                  <span className="text-zinc-100">{receipt.city}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Payment</span>
                  <span className="text-zinc-100">{receipt.paymentMethod}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Dispatch Time</span>
                  <span className="text-zinc-100">{receipt.timestamp}</span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between font-bold text-white">
                  <span>Total Paid</span>
                  <span className="text-[#F59E0B]">
                    {formatInr(receipt.total)}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Castings Reserved ({receipt.items.length})
                </p>
                {receipt.items.map((item) => (
                  <div
                    key={item.casting.id}
                    className="flex items-center justify-between text-xs text-zinc-300"
                  >
                    <span className="truncate pr-2">
                      {item.quantity}x {item.casting.name}
                    </span>
                    <span className="font-mono text-zinc-400">
                      {formatInr(item.casting.priceInr * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  onClose();
                }}
                className="w-full rounded-lg bg-[#E11D48] py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-white hover:bg-[#BE123C]"
              >
                Back to Pit-Lane Catalog
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#14171F] text-zinc-500">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-zinc-200">
                Your Garage is Empty
              </h3>
              <p className="mt-1.5 max-w-xs text-xs text-zinc-400">
                Stage RLC exclusives, Super Treasure Hunts, or Car Culture
                castings to inspect shipping and complete checkout.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Insured Shipping Progress */}
              <div className="rounded-xl border border-white/10 bg-[#14171F] p-3.5">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <Truck className="h-4 w-4 text-[#F59E0B] shrink-0" />
                  {remainingForFree === 0 ? (
                    <span className="text-emerald-400">
                      Free Insured Vault Shipping unlocked!
                    </span>
                  ) : (
                    <span className="text-zinc-300">
                      Add{" "}
                      <strong className="text-[#F59E0B]">
                        {formatInr(remainingForFree)}
                      </strong>{" "}
                      more for free insured shipping
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E11D48] to-[#F59E0B] transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        (subtotal / FREE_SHIPPING_THRESHOLD) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <div className="space-y-3">
                {items.map(({ casting, quantity }) => (
                  <div
                    key={casting.id}
                    className="flex gap-3 rounded-xl border border-white/10 bg-[#14171F] p-2.5"
                  >
                    <DiecastCardArt casting={casting} compact />
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="truncate font-display text-sm font-bold text-white">
                            {casting.name}
                          </h4>
                          <p className="text-[11px] font-mono text-zinc-400">
                            {casting.series} • {casting.wheelType}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(casting.id)}
                          aria-label={`Remove ${casting.name}`}
                          className="text-zinc-500 hover:text-[#E11D48] p-0.5"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-white/10 bg-[#0A0B0E]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(casting.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-zinc-400 hover:text-white"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2.5 text-xs font-mono font-bold text-white">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(casting.id, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-zinc-400 hover:text-white"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-mono text-sm font-bold text-white">
                          {formatInr(casting.priceInr * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Checkout */}
        {items.length > 0 && !receipt && (
          <form
            onSubmit={handleCheckout}
            className="border-t border-white/10 bg-[#111319] p-5 space-y-3.5"
          >
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                  Collector Name
                </label>
                <input
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0A0B0E] px-2.5 py-1.5 text-xs text-white focus:border-[#E11D48] focus:outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                  Delivery City
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0A0B0E] px-2.5 py-1.5 text-xs text-white focus:border-[#E11D48] focus:outline-none"
                  placeholder="City"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                Payment Channel
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {["UPI Instant", "Card", "Vault COD"].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPaymentMethod(mode)}
                    className={`rounded-md border px-2 py-1.5 text-[11px] font-mono transition-colors ${
                      paymentMethod === mode
                        ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#FBBF24]"
                        : "border-white/10 bg-[#0A0B0E] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {formError && (
              <p className="text-xs font-mono text-[#FB7185]">{formError}</p>
            )}

            <div className="space-y-1.5 border-t border-white/10 pt-3 text-xs font-mono">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="text-zinc-200">{formatInr(subtotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#F59E0B]" />
                  Insured Blister Shipping
                </span>
                <span className={shipping === 0 ? "text-emerald-400" : "text-zinc-200"}>
                  {shipping === 0 ? "FREE" : formatInr(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-1">
                <span>Total Payable</span>
                <span className="text-[#F59E0B]">{formatInr(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#E11D48] px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider text-white transition-all hover:bg-[#BE123C] active:scale-[0.99]"
            >
              Confirm Pit-Lane Order
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
