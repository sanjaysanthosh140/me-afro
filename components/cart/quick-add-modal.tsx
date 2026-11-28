"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Minus, Plus, ShoppingCart, X } from "lucide-react";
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
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeQuickAdd();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeQuickAdd]);

  const activeVariant =
    quickAddProduct.variants.find((variant) => variant.id === selectedVariantId) ??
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
      <button
        type="button"
        aria-label="Close quick add"
        className="absolute inset-0 z-0 bg-black/55"
        onClick={closeQuickAdd}
      />

      <div className="relative z-10 flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-surface-container-lowest shadow-2xl md:max-w-[540px] md:rounded-2xl">
        <div className="flex shrink-0 items-center justify-between bg-primary-container px-4 py-3 text-on-primary">
          <div>
            <p className="text-[14px] font-semibold">Choose options</p>
            <p className="text-[11px] text-on-primary/80">{quickAddProduct.variantDimension}</p>
          </div>
          <button
            type="button"
            onClick={closeQuickAdd}
            aria-label="Close quick add"
            className="rounded-full p-2 hover:bg-primary/50 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-3 border-b border-outline-variant/40 p-3.5">
          <img
            src={activeVariant.image || quickAddProduct.image}
            alt=""
            className="h-[76px] w-[76px] shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0 flex-1">
            <h2 className="line-clamp-2 text-[13px] font-medium leading-5 text-on-surface">
              {quickAddProduct.title}
            </h2>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="text-[20px] font-bold leading-6 text-on-surface">
                {formatMoney(activeVariant.price)}
              </span>
              {activeVariant.compareAtPrice && (
                <span className="text-[12px] text-on-surface-variant line-through">
                  {formatMoney(activeVariant.compareAtPrice)}
                </span>
              )}
              {discount !== null && discount > 0 && (
                <span className="text-[11px] font-semibold text-primary">Save {discount}%</span>
              )}
            </div>
            <p className={`text-[11px] ${activeVariant.inStock ? "text-tertiary" : "text-error"}`}>
              {activeVariant.inStock ? "In stock" : "Out of stock"}
            </p>
          </div>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-3.5 py-4">
          <section aria-label={`Select ${quickAddProduct.variantDimension}`}>
            <div className="mb-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <h3 className="text-[13px] font-semibold text-on-surface">
                {quickAddProduct.variantDimension}
              </h3>
              <span className="text-[12px] text-on-surface-variant">{activeVariant.optionLabel}</span>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {quickAddProduct.variants.map((variant) => {
                const selected = variant.id === activeVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={selected}
                    className={`min-w-0 touch-manipulation overflow-hidden rounded-lg border text-left transition-colors cursor-pointer active:scale-[0.98] ${
                      selected
                        ? "border-primary ring-1 ring-primary"
                        : "border-outline-variant/60 hover:border-on-surface-variant"
                    }`}
                  >
                    <img
                      src={variant.image || quickAddProduct.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-square w-full bg-surface-container-low object-cover"
                    />
                    <span className="block min-h-9 px-1.5 pt-1.5 text-center text-[11px] font-medium leading-4 text-on-surface line-clamp-2">
                      {variant.optionLabel}
                    </span>
                    <span className="block px-1.5 pb-1.5 text-center text-[11px] font-semibold text-on-surface">
                      {formatMoney(variant.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="flex items-center justify-between border-t border-outline-variant/40 pt-3">
            <span className="text-[13px] font-medium text-on-surface">Quantity</span>
            <div className="inline-flex h-10 items-center rounded-lg border border-outline-variant">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                aria-label="Decrease quantity"
                className="grid h-full w-10 place-items-center rounded-l-lg hover:bg-surface-container-low cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-[14px] font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.min(20, value + 1))}
                aria-label="Increase quantity"
                className="grid h-full w-10 place-items-center rounded-r-lg hover:bg-surface-container-low cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <Link
            href={`/product/${quickAddProduct.slug}`}
            onClick={closeQuickAdd}
            className="inline-flex items-center gap-1 text-[12px] font-medium text-primary underline underline-offset-2"
          >
            View product details <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="shrink-0 border-t border-outline-variant/50 bg-surface-container-lowest px-3.5 py-3 pb-safe">
          <button
            type="button"
            disabled={!activeVariant.inStock}
            onClick={handleConfirmAdd}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-secondary-container px-4 py-3 text-[14px] font-bold text-on-secondary-container transition-colors hover:bg-secondary hover:text-on-secondary cursor-pointer disabled:opacity-50"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add to cart - {formatMoney(activeVariant.price * quantity)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
