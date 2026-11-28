"use client";

import { CheckCircle2, Truck } from "lucide-react";
import { STORE_CONFIG } from "@/lib/config/store";
import { useStore } from "@/components/providers/store-provider";

export function ShippingProgress() {
  const {
    qualifiesFreeShipping,
    freeShippingRemaining,
    freeShippingProgressPercent,
    formatMoney,
  } = useStore();

  return (
    <div className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/50 shadow-xs space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
        <div className="flex items-center gap-2">
          {qualifiesFreeShipping ? (
            <CheckCircle2 className="w-5 h-5 text-tertiary shrink-0" />
          ) : (
            <Truck className="w-5 h-5 text-primary shrink-0" />
          )}
          {qualifiesFreeShipping ? (
            <span className="font-semibold text-tertiary">
              Great news! Your selected items qualify for{" "}
              <strong className="underline">Free Standard Shipping</strong> (
              {formatMoney(STORE_CONFIG.freeShippingThreshold)}+).
            </span>
          ) : (
            <span className="text-on-surface">
              Add{" "}
              <strong className="text-primary font-bold">
                {formatMoney(freeShippingRemaining)}
              </strong>{" "}
              more to unlock{" "}
              <strong>
                Free Shipping ({formatMoney(STORE_CONFIG.freeShippingThreshold)}+)
              </strong>
              .
            </span>
          )}
        </div>
        <span className="text-[11px] font-semibold text-on-surface-variant">
          {freeShippingProgressPercent}%
        </span>
      </div>

      <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            qualifiesFreeShipping ? "bg-tertiary" : "bg-secondary-container"
          }`}
          style={{ width: `${freeShippingProgressPercent}%` }}
        />
      </div>
    </div>
  );
}
