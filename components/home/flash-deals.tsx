"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { ProductGrid } from "@/components/catalog/product-grid";
import { STORE_CONFIG } from "@/lib/config/store";

export function FlashDeals() {
  // Real countdown timer initialized on client so hydration matches cleanly
  const [secondsLeft, setSecondsLeft] = useState(6 * 3600 + 42 * 60 + 19);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 6 * 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const dealProducts = PRODUCTS.filter((p) => p.isDeal).slice(0, 6);

  return (
    <section className="px-3 md:px-4 lg:px-10 pt-5 md:pt-7">
      <div className="max-w-[1440px] mx-auto space-y-5">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div className="inline-flex items-center gap-1.5">
              <h2 className="font-display text-[20px] sm:text-[24px] font-bold text-on-surface">
                Unbeatable Guild Deals
              </h2>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[12px] font-semibold">
              <Clock className="w-3.5 h-3.5 text-secondary" />
              <span>Ends in</span>
              <span className="font-mono font-bold">
                {hours}:{mins}:{secs}
              </span>
            </div>

            <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-tertiary-fixed/70 text-on-tertiary-fixed text-[11px] font-bold">
              Direct Guild Prices
            </span>
          </div>

          <Link
            href="/search?collection=deals"
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:text-secondary transition-colors"
          >
            <span>See all deals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6-Column Deal Shelf */}
        <ProductGrid products={dealProducts} columns={6} compact />

        {/* BNPL & Co-op Revenue Transparency Strip */}
        <div className="bg-surface-container-low rounded-xl border border-outline-variant/50 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-on-surface">
            <span className="font-display font-bold text-primary">
              Flexible Checkout Preview
            </span>
            <span className="text-on-surface-variant">
              Pay in 4 interest-free installments or Cash on Delivery (Demo)
            </span>
          </div>

          <div className="flex items-center gap-2 text-tertiary font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              {STORE_CONFIG.guildRevenueSharePercent}% Revenue Returned Directly to Artisan Guilds
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
