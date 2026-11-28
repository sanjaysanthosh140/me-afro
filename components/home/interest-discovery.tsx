"use client";
import { useMemo, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { ProductGrid } from "@/components/catalog/product-grid";
import { useStore } from "@/components/providers/store-provider";

const INTEREST_CHIPS = [
  { key: "all", label: "All Crafts" },
  { key: "textiles", label: "Textiles & Mudcloth" },
  { key: "jewelry", label: "Handcrafted Jewelry" },
  { key: "home-living", label: "Home & Living" },
  { key: "natural-beauty", label: "Natural Beauty" },
  { key: "art", label: "Art & Sculptures" },
];

const INITIAL_BATCH = 12;
const BATCH_STEP = 12;

export function InterestDiscovery() {
  const { user, openAccountModal, hydrated } = useStore();
  const [selectedInterest, setSelectedInterest] = useState("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [stickyBarDismissed, setStickyBarDismissed] = useState(false);

  const filteredProducts = useMemo(() => {
    if (selectedInterest === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.interestTags.includes(selectedInterest));
  }, [selectedInterest]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleSelectChip = (key: string) => {
    setSelectedInterest(key);
    setVisibleCount(INITIAL_BATCH);
  };

  return (
    <section className="px-3 md:px-4 lg:px-10 py-6 md:py-9">
      <div className="max-w-[1440px] mx-auto">
        {/* Centered Heading */}
        <div className="text-center mb-4 md:mb-6">
          <div className="inline-flex items-center gap-1.5 text-primary text-[11px] font-bold uppercase tracking-widest mb-1">
            <span>Curated By Craft Discipline</span>
          </div>
          <h2 className="font-display text-[22px] sm:text-[28px] font-bold text-on-surface">
            Explore Your Interests
          </h2>
        </div>

        {/* Scrollable Interest Chips */}
        <div className="flex items-center md:justify-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-4">
          {INTEREST_CHIPS.map((chip) => {
            const active = selectedInterest === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => handleSelectChip(chip.key)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  active
                    ? "bg-primary-container text-on-primary border-primary-container shadow-xs"
                    : "bg-surface-container-lowest text-on-surface-variant border-outline-variant/60 hover:bg-surface-container hover:text-on-surface"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Product Feed */}
        <ProductGrid products={visibleProducts} columns={6} />

        {/* Incremental Loader */}
        <div className="mt-7 flex flex-col items-center gap-2">
          <p className="text-[12px] text-on-surface-variant">
            Showing {visibleProducts.length} of {filteredProducts.length} artisanal pieces
          </p>
          {hasMore ? (
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + BATCH_STEP)}
              className="inline-flex items-center gap-1.5 px-7 py-2.5 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary font-display font-bold text-[14px] shadow-sm transition-colors cursor-pointer"
            >
              <span>View more products</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          ) : (
            filteredProducts.length > INITIAL_BATCH && (
              <button
                type="button"
                onClick={() => setVisibleCount(INITIAL_BATCH)}
                className="px-6 py-2 rounded-full border border-outline-variant text-[13px] font-semibold text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                Show fewer items
              </button>
            )
          )}
        </div>
      </div>

      {/* Mobile Sticky Bottom Guest Sign-In Strip (matches mobile reference) */}
      {hydrated && !user && !stickyBarDismissed && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-inverse-surface/95 backdrop-blur-xs text-inverse-on-surface px-3.5 py-2.5 pb-safe flex items-center justify-between gap-2 shadow-2xl border-t border-outline/30">
          <span className="text-[12px] font-medium truncate">
            Sign in for the best craft experience
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => openAccountModal("signin")}
              className="px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-[12px] font-bold"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setStickyBarDismissed(true)}
              aria-label="Dismiss sign in bar"
              className="p-1 text-outline-variant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
