"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { calcDiscountPercent } from "@/lib/format";
import { STORE_CONFIG } from "@/lib/config/store";
import { useStore } from "@/components/providers/store-provider";
import type { Product, ProductVariant } from "@/types/store";

interface ProductBuyBoxProps {
  product: Product;
  selectedVariant: ProductVariant;
  onSelectVariant: (variant: ProductVariant) => void;
}

export function ProductBuyBox({
  product,
  selectedVariant,
  onSelectVariant,
}: ProductBuyBoxProps) {
  const router = useRouter();
  const { addToCart, formatMoney } = useStore();
  const [quantity, setQuantity] = useState(1);
  const discount = calcDiscountPercent(selectedVariant.price, selectedVariant.compareAtPrice);

  const handleAdd = () => addToCart(product, selectedVariant, quantity);

  const handleBuyNow = () => {
    addToCart(product, selectedVariant, quantity);
    router.push("/checkout");
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="text-[13px] text-on-surface-variant">
          {product.guildName} | {product.guildRegion}, {product.originCountry}
        </p>
        <h1 className="text-[23px] sm:text-[27px] leading-tight font-bold text-on-surface">
          {product.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-on-surface-variant">
          <span className="font-semibold text-on-surface">{product.rating.toFixed(1)}</span>
          <span aria-hidden="true">|</span>
          <a href="#reviews" className="underline underline-offset-2 hover:text-primary">
            {product.reviewsCountLabel} ratings
          </a>
          {product.soldLabel && (
            <>
              <span aria-hidden="true">|</span>
              <span>{product.soldLabel}</span>
            </>
          )}
        </div>
      </div>

      <div className="space-y-2 border-y border-outline-variant/50 py-4">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span data-testid="pdp-price" className="text-[30px] sm:text-[34px] font-bold leading-none text-on-surface">
            {formatMoney(selectedVariant.price)}
          </span>
          {selectedVariant.compareAtPrice && (
            <span className="text-[15px] text-on-surface-variant line-through">
              {formatMoney(selectedVariant.compareAtPrice)}
            </span>
          )}
          {discount !== null && discount > 0 && (
            <span className="text-[13px] font-semibold text-primary">Save {discount}%</span>
          )}
        </div>
        <p className="text-[12px] text-on-surface-variant">
          Free shipping on orders over {formatMoney(STORE_CONFIG.freeShippingThreshold)}
          <span aria-hidden="true"> | </span>
          {STORE_CONFIG.returnWindowDays}-day returns
        </p>
      </div>

      {product.variants.length > 1 && (
        <section className="space-y-2.5" aria-label={`Choose ${product.variantDimension}`}>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <h2 className="text-[14px] font-semibold text-on-surface">{product.variantDimension}</h2>
            <span className="text-[13px] text-on-surface-variant">{selectedVariant.name}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const active = variant.id === selectedVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => onSelectVariant(variant)}
                  aria-pressed={active}
                  data-testid={`variant-${variant.id}`}
                  className={`flex items-center gap-2 rounded-lg border p-1.5 pr-3 text-left transition-colors cursor-pointer ${
                    active
                      ? "border-primary ring-1 ring-primary"
                      : "border-outline-variant hover:border-on-surface-variant"
                  }`}
                >
                  <img
                    src={variant.image || product.image}
                    alt=""
                    className="h-12 w-12 rounded-md object-cover"
                  />
                  <span className="text-[12px] font-medium text-on-surface">
                    {variant.optionLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <div className="flex items-center gap-3">
        <label htmlFor="product-quantity" className="text-[13px] font-semibold text-on-surface">
          Quantity
        </label>
        <div className="inline-flex h-10 items-center rounded-lg border border-outline-variant">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            aria-label="Decrease quantity"
            className="grid h-full w-9 place-items-center rounded-l-lg hover:bg-surface-container-low cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>
          <input
            id="product-quantity"
            aria-label="Quantity"
            type="number"
            min={1}
            max={20}
            step={1}
            value={quantity}
            onChange={(event) => {
              const next = Number(event.target.value);
              if (Number.isFinite(next)) setQuantity(Math.min(20, Math.max(1, next || 1)));
            }}
            className="h-full w-12 border-x border-outline-variant bg-transparent text-center text-[14px] font-medium focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(20, value + 1))}
            aria-label="Increase quantity"
            className="grid h-full w-9 place-items-center rounded-r-lg hover:bg-surface-container-low cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <span className={`text-[13px] ${selectedVariant.inStock ? "text-on-surface-variant" : "text-error"}`}>
          {selectedVariant.inStock ? "In stock" : "Sold out"}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={!selectedVariant.inStock}
          onClick={handleAdd}
          data-testid="pdp-add-to-cart"
          className="min-h-12 rounded-full bg-secondary-container px-5 py-3 text-[14px] font-bold text-on-secondary-container transition-colors hover:bg-secondary hover:text-on-secondary cursor-pointer disabled:opacity-50"
        >
          <span className="inline-flex items-center justify-center gap-2">
            <ShoppingCart className="h-4 w-4" /> Add to cart
          </span>
        </button>
        <button
          type="button"
          disabled={!selectedVariant.inStock}
          onClick={handleBuyNow}
          className="min-h-12 rounded-full border border-outline-variant px-5 py-3 text-[14px] font-semibold text-on-surface transition-colors hover:bg-surface-container-low cursor-pointer disabled:opacity-50"
        >
          Buy now
        </button>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 flex items-center gap-3 border-t border-outline-variant bg-surface-container-lowest/95 px-3 py-2.5 pb-safe backdrop-blur-xs">
        <div className="min-w-0 shrink-0">
          <p className="max-w-32 truncate text-[11px] text-on-surface-variant">
            {selectedVariant.optionLabel}
          </p>
          <p className="font-display text-[16px] font-bold text-on-surface">
            {formatMoney(selectedVariant.price * quantity)}
          </p>
        </div>
        <button
          type="button"
          disabled={!selectedVariant.inStock}
          onClick={handleAdd}
          data-testid="mobile-pdp-add-to-cart"
          className="min-h-11 flex-1 rounded-full bg-secondary-container px-4 py-2.5 text-[14px] font-bold text-on-secondary-container cursor-pointer disabled:opacity-50"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
