"use client";

import { Lock } from "lucide-react";
import { STORE_CONFIG } from "@/lib/config/store";
import { useStore } from "@/components/providers/store-provider";

interface CheckoutSummaryProps {
  onPlaceOrder: () => void;
  submitting: boolean;
}

export function CheckoutSummary({ onPlaceOrder, submitting }: CheckoutSummaryProps) {
  const {
    cart,
    selectedItems,
    qualifiesFreeShipping,
    formatMoney,
  } = useStore();

  const items = selectedItems.length > 0 ? selectedItems : cart;
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shippingFee =
    items.length === 0 || qualifiesFreeShipping || subtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.standardShippingFee;
  const total = subtotal + shippingFee;

  return (
    <aside className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/60 shadow-sm space-y-4 lg:sticky lg:top-28">
      <h2 className="font-display font-bold text-[18px] text-on-surface">
        Order Review ({items.reduce((s, i) => s + i.quantity, 0)} items)
      </h2>

      <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
        {items.map((item) => (
          <div key={item.key} className="flex items-center gap-3 text-[12px]">
            <img
              src={item.image}
              alt={item.title}
              className="w-12 h-12 rounded-lg object-cover shrink-0 border border-outline-variant/40"
            />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-on-surface truncate">{item.title}</p>
              <p className="text-on-surface-variant">
                {item.variantName} × {item.quantity}
              </p>
            </div>
            <span className="font-bold text-on-surface shrink-0">
              {formatMoney(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="pt-3 border-t border-outline-variant/50 space-y-2 text-[13px]">
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Subtotal</span>
          <span className="font-semibold">{formatMoney(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Shipping</span>
          <span className="font-semibold text-tertiary">
            {shippingFee === 0 ? "FREE" : formatMoney(shippingFee)}
          </span>
        </div>
        <div className="flex justify-between items-baseline pt-2 border-t border-outline-variant/40">
          <span className="font-display font-bold text-[15px]">Total</span>
          <span className="font-display font-extrabold text-[22px] text-primary">
            {formatMoney(total)}
          </span>
        </div>
      </div>

      <button
        type="button"
        disabled={submitting || items.length === 0}
        onClick={onPlaceOrder}
        className="w-full py-3.5 px-5 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary font-display font-bold text-[15px] flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer disabled:opacity-50"
      >
        <Lock className="w-4 h-4" />
        <span>{submitting ? "Placing Demo Order..." : "Place Demo Order"}</span>
      </button>

      <p className="text-[11px] text-on-surface-variant text-center">
        Demo storefront flow: creates a local sample confirmation receipt with no real charge.
      </p>
    </aside>
  );
}
