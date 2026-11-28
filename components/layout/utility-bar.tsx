"use client";

import Link from "next/link";
import { ChevronDown, Globe, RotateCcw, ShieldCheck, Smartphone, Truck } from "lucide-react";
import { useState } from "react";
import { CURRENCY_OPTIONS, STORE_CONFIG } from "@/lib/config/store";
import { useStore } from "@/components/providers/store-provider";

export function UtilityBar() {
  const { currency, setCurrencyByCode, formatMoney } = useStore();
  const [openCurrency, setOpenCurrency] = useState(false);

  return (
    <div className="hidden md:block bg-inverse-surface text-inverse-on-surface text-[12px] leading-4 py-1.5 px-4 lg:px-10">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-tertiary-fixed shrink-0" />
            <span>
              Free Shipping min{" "}
              <strong className="font-semibold">
                {formatMoney(STORE_CONFIG.freeShippingThreshold)}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-tertiary-fixed shrink-0" />
            <span>Delivery Guarantee</span>
          </div>
          <div className="hidden lg:flex items-center gap-1.5">
            <RotateCcw className="w-3.5 h-3.5 text-tertiary-fixed shrink-0" />
            <span>{STORE_CONFIG.returnWindowDays}-Day Returns</span>
          </div>
        </div>

        <div className="flex items-center gap-3.5">
          <Link
            href="/#app-promo"
            className="flex items-center gap-1 hover:text-surface-bright transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Get Me-Afro App</span>
          </Link>
          <span className="text-outline">|</span>
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenCurrency((v) => !v)}
              aria-expanded={openCurrency}
              className="flex items-center gap-1 hover:text-surface-bright transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{currency.label}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            {openCurrency && (
              <div
                onMouseLeave={() => setOpenCurrency(false)}
                className="absolute right-0 top-full mt-1.5 w-36 rounded-lg bg-surface-container-lowest text-on-surface shadow-lg border border-outline-variant/50 py-1 z-50"
              >
                {CURRENCY_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      setCurrencyByCode(opt.code);
                      setOpenCurrency(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-surface-container flex items-center justify-between ${
                      opt.code === currency.code ? "font-bold text-primary" : ""
                    }`}
                  >
                    <span>{opt.label}</span>
                    {opt.code === currency.code && <span>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
