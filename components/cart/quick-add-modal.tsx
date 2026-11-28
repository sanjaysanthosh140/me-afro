"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Clock, Minus, Plus, ShoppingCart, Star, X } from "lucide-react";
import { calcDiscountPercent } from "@/lib/format";
import { useStore } from "@/components/providers/store-provider";

import type { Product } from "@/types/store";

export function QuickAddModal() {
  const { quickAddProduct, closeQuickAdd } = useStore();
  if (!quickAddProduct) return null;
  return (
    <QuickAddModalContent
      key={quickAddProduct.id}
      quickAddProduct={quickAddProduct}
      closeQuickAdd={closeQuickAdd}
    />
  );
}

function QuickAddModalContent({
  quickAddProduct,
  closeQuickAdd,
}: {
  quickAddProduct: Product;
  closeQuickAdd: () => void;
}) {
  const { addToCart, formatMoney } = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    quickAddProduct.variants[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickAdd();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeQuickAdd]);

  const activeVariant =
    quickAddProduct.variants.find((v) => v.id === selectedVariantId) ??
    quickAddProduct.variants[0];
  if (!activeVariant) return null;

  const discount = calcDiscountPercent(activeVariant.price, activeVariant.compareAtPrice);

  const handleConfirmAdd = () => {
    addToCart(quickAddProduct, activeVariant, quantity);
    closeQuickAdd();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Select options for ${quickAddProduct.title}`}
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={closeQuickAdd}
      />

      <div className="relative w-full md:max-w-[540px] bg-surface-container-lowest rounded-t-2xl md:rounded-2xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden">
        {/* Flash / Deal header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-primary-container text-on-primary">
          <div className="flex items-center gap-2 text-[12px] font-semibold">
            <Clock className="w-4 h-4 text-secondary-container" />
            <span>{quickAddProduct.guildName} • Direct Fair Trade</span>
          </div>
          <button
            type="button"
            onClick={closeQuickAdd}
            aria-label="Close quick add"
            className="p-1 rounded-full hover:bg-primary/60 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable options area */}
        <div className="p-4 md:p-5 overflow-y-auto space-y-5 flex-1">
          {/* Selected variant preview row */}
          <div className="flex gap-3.5 items-start">
            <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-surface-container-low shrink-0 border border-outline-variant/50">
              <img
                src={activeVariant.image || quickAddProduct.image}
                alt={activeVariant.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-display font-bold text-[15px] text-on-surface line-clamp-2 mb-1">
                {quickAddProduct.title}
              </h3>
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <span className="font-display text-[22px] font-extrabold text-primary">
                  {formatMoney(activeVariant.price)}
                </span>
                {activeVariant.compareAtPrice && (
                  <span className="text-[13px] text-outline line-through">
                    {formatMoney(activeVariant.compareAtPrice)}
                  </span>
                )}
                {discount && (
                  <span className="px-1.5 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold">
                    -{discount}%
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-[12px] text-on-surface-variant">
                <span className="inline-flex items-center gap-0.5 font-semibold text-secondary">
                  <Star className="w-3.5 h-3.5 fill-secondary text-secondary" />
                  {quickAddProduct.rating.toFixed(1)}
                </span>
                <span>({quickAddProduct.reviewsCountLabel})</span>
                <span>•</span>
                <span className="text-tertiary font-medium">
                  {activeVariant.inStock ? `${activeVariant.stockCount} available` : "Out of stock"}
                </span>
              </div>
            </div>
          </div>

          {/* Photo-based Variant Grid (matching mobile reference bottom sheet) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[13px] font-bold text-on-surface">
                {quickAddProduct.variantDimension}:{" "}
                <span className="font-medium text-primary">{activeVariant.optionLabel}</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {quickAddProduct.variants.map((variant) => {
                const isSelected = variant.id === activeVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-2 border-primary bg-primary-fixed/25 shadow-sm"
                        : "border-outline-variant/60 bg-surface-container-low hover:border-outline"
                    }`}
                  >
                    <div className="aspect-square w-full overflow-hidden bg-surface-container">
                      <img
                        src={variant.image || quickAddProduct.image}
                        alt={variant.optionLabel}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-2">
                      <p className="text-[12px] font-semibold text-on-surface truncate">
                        {variant.optionLabel}
                      </p>
                      <p className="text-[11px] text-primary font-bold">
                        {formatMoney(variant.price)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Stepper */}
          <div className="flex items-center justify-between pt-2 border-t border-outline-variant/40">
            <span className="text-[13px] font-bold text-on-surface">Qty</span>
            <div className="inline-flex items-center rounded-lg border border-outline-variant bg-surface-container-low">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-2 hover:bg-surface-container rounded-l-lg cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-[14px] font-bold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="p-2 hover:bg-surface-container rounded-r-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <Link
            href={`/product/${quickAddProduct.slug}`}
            onClick={closeQuickAdd}
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
          >
            <span>View full artisan specs &amp; reviews</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Pinned Bottom Add to Cart CTA */}
        <div className="p-3.5 md:px-5 border-t border-outline-variant/50 bg-surface-container-lowest pb-safe">
          <button
            type="button"
            disabled={!activeVariant.inStock}
            onClick={handleConfirmAdd}
            className="w-full py-3 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary font-display font-bold text-[15px] flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer disabled:opacity-50"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Add to cart — {formatMoney(activeVariant.price * quantity)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
