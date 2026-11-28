"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Lock, RotateCcw, ShieldCheck, Tag } from "lucide-react";
import { STORE_CONFIG } from "@/lib/config/store";
import { useStore } from "@/components/providers/store-provider";

export function OrderSummary() {
  const {
    selectedItems,
    selectedSubtotal,
    selectedSavings,
    qualifiesFreeShipping,
    formatMoney,
  } = useStore();

  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const selectedCount = selectedItems.reduce((sum, i) => sum + i.quantity, 0);
  const shippingFee =
    selectedCount === 0 || qualifiesFreeShipping ? 0 : STORE_CONFIG.standardShippingFee;
  const promoDiscount = appliedPromo ? Number((selectedSubtotal * 0.1).toFixed(2)) : 0;
  const estimatedTotal = Math.max(0, selectedSubtotal - promoDiscount + shippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = promoCode.trim().toUpperCase();
    if (clean === "MEAFRO10" || clean === "GUILD10") {
      setAppliedPromo(clean);
      setPromoFeedback(`Applied ${clean}: 10% demo collector discount!`);
    } else {
      setPromoFeedback("Try demo code MEAFRO10 for 10% off.");
    }
  };

  return (
    <>
      <aside className="hidden md:block bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/60 shadow-sm lg:sticky lg:top-28 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-[18px] text-on-surface">
            Order Summary
          </h2>
          <span className="text-[11px] font-semibold text-on-surface-variant">
            {selectedCount} selected
          </span>
        </div>

        {/* Promo Input */}
        <form onSubmit={handleApplyPromo} className="space-y-1.5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="w-3.5 h-3.5 text-outline absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code (e.g. MEAFRO10)"
                className="w-full pl-8 pr-3 py-2 rounded-lg border border-outline-variant bg-surface-container-low text-[12px] focus:outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-2 rounded-lg bg-surface-container-high hover:bg-primary hover:text-on-primary text-[12px] font-bold transition-colors cursor-pointer"
            >
              Apply
            </button>
          </div>
          {promoFeedback && (
            <p className="text-[11px] text-tertiary font-medium">{promoFeedback}</p>
          )}
        </form>

        {/* Line Breakdown */}
        <div className="space-y-2.5 text-[13px] pt-2 border-t border-outline-variant/40">
          <div className="flex justify-between">
            <span className="text-on-surface-variant">Item(s) subtotal</span>
            <span data-testid="cart-subtotal" className="font-semibold text-on-surface">
              {formatMoney(selectedSubtotal)}
            </span>
          </div>

          {selectedSavings > 0 && (
            <div className="flex justify-between text-secondary">
              <span>Guild markdown savings</span>
              <span className="font-semibold">-{formatMoney(selectedSavings)}</span>
            </div>
          )}

          {promoDiscount > 0 && (
            <div className="flex justify-between text-tertiary">
              <span>Promo ({appliedPromo})</span>
              <span className="font-semibold">-{formatMoney(promoDiscount)}</span>
            </div>
          )}

          <div className="flex justify-between">
            <span className="text-on-surface-variant">Estimated shipping</span>
            <span className="font-semibold text-tertiary">
              {shippingFee === 0 ? "FREE" : formatMoney(shippingFee)}
            </span>
          </div>

          <div className="pt-3 border-t border-outline-variant/60 flex items-baseline justify-between">
            <span className="font-display font-bold text-[15px] text-on-surface">
              Estimated Total
            </span>
            <span
              data-testid="cart-total"
              className="font-display font-extrabold text-[22px] text-primary"
            >
              {formatMoney(estimatedTotal)}
            </span>
          </div>
        </div>

        {/* Proceed to Checkout CTA */}
        <Link
          href={selectedCount > 0 ? "/checkout" : "/cart"}
          aria-disabled={selectedCount === 0}
          className={`w-full py-3.5 px-5 rounded-full font-display font-bold text-[15px] flex items-center justify-center gap-2 shadow-sm transition-colors ${
            selectedCount > 0
              ? "bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary"
              : "bg-surface-container-high text-outline pointer-events-none"
          }`}
        >
          <span>Proceed to Checkout ({selectedCount})</span>
        </Link>

        {/* Payment Method & Buyer Protection Preview */}
        <div className="pt-2 space-y-2 text-[12px] text-on-surface-variant border-t border-outline-variant/40">
          <div className="flex items-center gap-2 text-tertiary font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Me-Afro Buyer Protection (Demo Storefront)</span>
          </div>
          <ul className="space-y-1 text-[11px]">
            <li className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-tertiary" />
              <span>Demo Cash on Delivery &amp; Card Preview available</span>
            </li>
            <li className="flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 text-tertiary" />
              <span>{STORE_CONFIG.returnWindowDays}-Day return &amp; refund window</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-tertiary" />
              <span>{STORE_CONFIG.guildRevenueSharePercent}% revenue sent to guilds</span>
            </li>
          </ul>
        </div>
      </aside>

      {/* Mobile Pinned Checkout Bar above Safe Area */}
      {selectedCount > 0 && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-surface-container-lowest/95 backdrop-blur-xs border-t border-outline-variant/60 px-3 py-2.5 pb-safe flex items-center justify-between gap-3 shadow-2xl">
          <div>
            {selectedSavings > 0 && (
              <p className="text-[11px] text-secondary font-semibold leading-tight">
                Saved {formatMoney(selectedSavings)}
              </p>
            )}
            <p className="font-display font-extrabold text-[18px] text-primary leading-tight">
              {formatMoney(estimatedTotal)}
            </p>
          </div>
          <Link
            href="/checkout"
            className="px-6 py-2.5 rounded-full bg-secondary-container text-on-secondary-container font-display font-bold text-[14px] shadow-sm"
          >
            Checkout ({selectedCount})
          </Link>
        </div>
      )}
    </>
  );
}
