"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { Check, ShoppingCart, Star } from "lucide-react";
import { calcDiscountPercent } from "@/lib/format";
import { useStore } from "@/components/providers/store-provider";
import type { Product } from "@/types/store";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
  onProductClick?: () => void;
}

const BADGE_CLASSES: Record<NonNullable<Product["badgeTone"]>, string> = {
  secondary: "bg-secondary-container text-on-secondary-container",
  tertiary: "bg-tertiary text-on-tertiary",
  error: "bg-error text-on-error",
  dark: "bg-inverse-surface text-inverse-on-surface",
};

export function ProductCard({ product, compact = false, onProductClick }: ProductCardProps) {
  const { openQuickAdd, formatMoney } = useStore();
  const discount = calcDiscountPercent(product.price, product.compareAtPrice);
  const badgeClass = BADGE_CLASSES[product.badgeTone ?? "secondary"];
  const handleQuickAdd = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    openQuickAdd(product);
  };

  return (
    <article className="group relative flex flex-col bg-surface-container-lowest rounded-lg p-1 md:rounded-xl md:p-2 transition-all duration-200 md:hover:shadow-xl md:hover:-translate-y-0.5 border border-outline-variant/30">
      {/* Square Photo */}
      <div className="relative w-full aspect-square rounded-md md:rounded-lg overflow-hidden bg-surface-container-low mb-1.5 md:mb-2.5">
        <Link href={`/product/${product.slug}`} onClick={onProductClick} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {product.badge && (
          <div className="absolute top-1 left-1 md:top-2 md:left-2 pointer-events-none">
            <span
              className={`px-1 py-0.5 rounded text-[8px] md:text-[10px] font-bold uppercase tracking-wide shadow-xs ${badgeClass}`}
            >
              {product.badge}
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-haspopup="dialog"
          className="hidden md:block absolute bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity bg-surface-container-lowest/95 backdrop-blur-xs text-on-surface px-3 py-1 rounded-full text-[11px] font-semibold shadow-md whitespace-nowrap cursor-pointer"
        >
          Quick Options
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 px-0.5">
        <Link href={`/product/${product.slug}`} onClick={onProductClick} className="block mb-1 min-h-8 md:min-h-9">
          <h3
            className={`${
              compact ? "text-[12px] md:text-[13px]" : "text-[12px] md:text-[14px]"
            } leading-4 md:leading-[18px] font-medium text-on-surface line-clamp-2 group-hover:text-primary transition-colors`}
          >
            {product.title}
          </h3>
        </Link>

        {/* Price Line */}
        <div className="flex flex-wrap items-baseline gap-1.5 mb-1">
          <span className="font-sans text-[15px] md:text-[19px] leading-5 md:leading-6 font-bold text-on-surface whitespace-nowrap">
            {formatMoney(product.price)}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="hidden md:inline text-[11px] text-outline line-through">
              {formatMoney(product.compareAtPrice)}
            </span>
          )}
          {discount && (
            <span className="hidden md:inline text-[11px] font-bold text-secondary">-{discount}%</span>
          )}
        </div>

        {/* Sold + Guild or Guarantee */}
        {product.lowestPriceGuarantee ? (
          <div className="text-tertiary text-[11px] font-semibold flex items-center gap-1 mb-1">
            <Check className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Direct Guild Pricing</span>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-1 text-[11px] text-on-surface-variant mb-1">
            <span className="text-secondary font-medium truncate">{product.soldLabel}</span>
            <span className="hidden sm:inline px-1.5 py-0.5 rounded bg-surface-container-high text-[10px] font-medium truncate max-w-[105px]">
              {product.originCountry}
            </span>
          </div>
        )}

        {/* Bottom Rating & Quick Add Trigger */}
        <div className="flex items-center justify-between mt-auto pt-1.5">
          <div className="flex items-center gap-0.5 min-w-0">
            <Star className="w-3.5 h-3.5 fill-secondary text-secondary shrink-0" />
            <span className="text-[12px] font-semibold text-on-surface">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[10px] text-outline truncate">
              ({product.reviewsCountLabel})
            </span>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-haspopup="dialog"
            aria-label={`Quick add ${product.title}`}
            data-testid={`quick-add-${product.slug}`}
            className="h-10 w-10 touch-manipulation rounded-full bg-surface-container-low hover:bg-primary hover:text-on-primary text-on-surface flex items-center justify-center transition-colors shadow-xs border border-outline-variant/40 shrink-0 cursor-pointer active:scale-95"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
