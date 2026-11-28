"use client";

import Link from "next/link";
import { Bookmark, Minus, Plus, RotateCcw, ShieldCheck, Store, Trash2 } from "lucide-react";
import { getProductBySlug } from "@/data/catalog";
import { calcDiscountPercent } from "@/lib/format";
import { useStore } from "@/components/providers/store-provider";

export function CartItems() {
  const {
    cart,
    savedItems,
    user,
    openAccountModal,
    toggleSelectItem,
    toggleSelectAll,
    updateQuantity,
    updateCartItemVariant,
    removeFromCart,
    saveForLater,
    moveToCart,
    removeSavedItem,
    formatMoney,
  } = useStore();

  const allSelected = cart.length > 0 && cart.every((item) => item.selected);
  const selectedCount = cart.filter((item) => item.selected).length;

  return (
    <div className="space-y-4">
      {/* Guest Sign-In Reminder Strip (matches mobile cart reference) */}
      {!user && (
        <div className="bg-inverse-surface text-inverse-on-surface rounded-xl px-4 py-2.5 flex items-center justify-between gap-3 text-[12px]">
          <span>
            Sign in / Register to pair orders with your demo profile (guest cart stays preserved).
          </span>
          <button
            type="button"
            onClick={() => openAccountModal("signin")}
            className="px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-bold shrink-0 cursor-pointer"
          >
            Sign in
          </button>
        </div>
      )}

      {/* Select All Header */}
      <div className="flex items-center justify-between gap-3 border-b border-outline-variant/50 bg-transparent px-1 py-2.5 md:rounded-xl md:border md:bg-surface-container-lowest md:px-4 md:py-3">
        <label className="inline-flex items-center gap-2.5 cursor-pointer text-[13px] md:text-[14px] font-semibold text-on-surface">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={(e) => toggleSelectAll(e.target.checked)}
            className="w-4 h-4 accent-primary rounded cursor-pointer"
          />
          <span className="md:hidden">All</span>
          <span className="hidden md:inline">
            Select all items ({selectedCount}/{cart.length})
          </span>
        </label>

        <span className="text-[12px] text-tertiary font-medium hidden sm:inline">
          Reservation &amp; inventory notice (Demo)
        </span>
      </div>

      {/* Cart Item Rows */}
      <div className="space-y-0 md:space-y-3">
        {cart.map((item) => {
          const catalogProduct = getProductBySlug(item.slug);
          const discount = calcDiscountPercent(item.price, item.compareAtPrice);

          return (
            <article
              key={item.key}
              data-testid={`cart-row-${item.key}`}
              className="bg-surface-container-lowest border-b border-outline-variant/50 px-1 py-3 space-y-2.5 md:space-y-3 md:rounded-xl md:border md:p-4 md:shadow-xs"
            >
              {/* Guild Row */}
              <div className="hidden md:flex items-center justify-between gap-2 pb-2 border-b border-outline-variant/30 text-[12px]">
                <div className="flex items-center gap-2 font-bold text-on-surface">
                  <Store className="w-4 h-4 text-primary" />
                  <span>{item.guildName}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-tertiary font-semibold text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Direct Craft Lot
                </span>
              </div>

              <div className="flex items-start gap-2.5 md:gap-4">
                <input
                  type="checkbox"
                  checked={item.selected}
                  onChange={() => toggleSelectItem(item.key)}
                  aria-label={`Select ${item.title}`}
                  className="mt-1.5 md:mt-2 h-4 w-4 accent-primary rounded cursor-pointer shrink-0"
                />

                <Link
                  href={`/product/${item.slug}`}
                  className="h-[78px] w-[78px] md:h-24 md:w-24 rounded-md md:rounded-lg overflow-hidden bg-surface-container-low shrink-0 border border-outline-variant/40"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-1.5">
                    <Link
                      href={`/product/${item.slug}`}
                      className="font-medium text-[12px] md:text-[14px] leading-4 md:leading-5 text-on-surface hover:text-primary line-clamp-2"
                    >
                      {item.title}
                    </Link>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`Remove ${item.title} (${item.variantName})`}
                      data-testid={`remove-${item.key}`}
                      className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error-container/30 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Variant Pill / Switcher */}
                  {catalogProduct && catalogProduct.variants.length > 1 ? (
                    <div>
                      <select
                        aria-label="Change variant"
                        value={item.variantId}
                        onChange={(e) => {
                          const next = catalogProduct.variants.find(
                            (v) => v.id === e.target.value
                          );
                          if (next) updateCartItemVariant(item.key, next);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-surface-container-low border border-outline-variant/60 text-[12px] font-medium text-on-surface cursor-pointer max-w-full"
                      >
                        {catalogProduct.variants.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-surface-container-low text-[12px] text-on-surface-variant font-medium">
                      {item.variantName}
                    </span>
                  )}

                  {/* Price & Qty Controls Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 md:pt-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-sans font-bold text-[16px] md:text-[18px] text-on-surface">
                        {formatMoney(item.price)}
                      </span>
                      {item.compareAtPrice && (
                        <span className="text-[12px] text-outline line-through">
                          {formatMoney(item.compareAtPrice)}
                        </span>
                      )}
                      {discount && (
                        <span className="px-1.5 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold">
                          -{discount}%
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 md:gap-3">
                      <button
                        type="button"
                        onClick={() => saveForLater(item.key)}
                        className="inline-flex items-center gap-1 text-[12px] text-on-surface-variant hover:text-primary cursor-pointer"
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Save for later</span>
                      </button>

                      <div className="inline-flex items-center rounded-lg border border-outline-variant bg-surface-container-low">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          data-testid={`qty-minus-${item.key}`}
                          className="grid h-9 w-9 place-items-center hover:bg-surface-container rounded-l-lg cursor-pointer touch-manipulation"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span
                          data-testid={`qty-value-${item.key}`}
                          className="w-8 text-center text-[13px] font-bold"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          data-testid={`qty-plus-${item.key}`}
                          className="grid h-9 w-9 place-items-center hover:bg-surface-container rounded-r-lg cursor-pointer touch-manipulation"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Saved For Later Section */}
      {savedItems.length > 0 && (
        <div className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/50 space-y-3">
          <h3 className="font-display font-bold text-[15px] text-on-surface">
            Saved for Later ({savedItems.length})
          </h3>
          <div className="space-y-2.5">
            {savedItems.map((saved) => (
              <div
                key={`${saved.productId}-${saved.variantId}`}
                className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-surface-container-low"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={saved.image}
                    alt={saved.title}
                    className="w-12 h-12 rounded-md object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <Link
                      href={`/product/${saved.slug}`}
                      className="text-[13px] font-semibold text-on-surface hover:text-primary block truncate"
                    >
                      {saved.title}
                    </Link>
                    <p className="text-[11px] text-on-surface-variant">
                      {saved.variantName} • {formatMoney(saved.price)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveToCart(saved)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-on-primary text-[11px] font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Move to cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSavedItem(saved.productId, saved.variantId)}
                    aria-label="Remove saved item"
                    className="p-1 text-outline hover:text-error cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
