"use client";

import { Banknote, CreditCard, ShieldAlert } from "lucide-react";
import type { PaymentMethodType } from "@/types/store";

interface PaymentMethodProps {
  selected: PaymentMethodType;
  onSelect: (method: PaymentMethodType) => void;
}

export function PaymentMethod({ selected, onSelect }: PaymentMethodProps) {
  return (
    <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/60 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display font-bold text-[18px] text-on-surface">
          Payment Method (Demo Preview)
        </h2>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
          <ShieldAlert className="w-3.5 h-3.5" />
          No real payment processed
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSelect("online_demo")}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer space-y-1.5 ${
            selected === "online_demo"
              ? "border-2 border-primary bg-primary-fixed/25 shadow-xs"
              : "border-outline-variant/60 bg-surface-container-low hover:border-outline"
          }`}
        >
          <div className="flex items-center gap-2 font-display font-bold text-[14px] text-on-surface">
            <CreditCard className="w-4 h-4 text-primary" />
            <span>Online Payment Preview (Demo)</span>
          </div>
          <p className="text-[12px] text-on-surface-variant">
            Simulates instant card / PayPal checkout without storing any real card details.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelect("cod_demo")}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer space-y-1.5 ${
            selected === "cod_demo"
              ? "border-2 border-primary bg-primary-fixed/25 shadow-xs"
              : "border-outline-variant/60 bg-surface-container-low hover:border-outline"
          }`}
        >
          <div className="flex items-center gap-2 font-display font-bold text-[14px] text-on-surface">
            <Banknote className="w-4 h-4 text-tertiary" />
            <span>Cash on Delivery (COD Demo)</span>
          </div>
          <p className="text-[12px] text-on-surface-variant">
            Place a demo order payable upon courier handoff in supported regions.
          </p>
        </button>
      </div>
    </div>
  );
}
