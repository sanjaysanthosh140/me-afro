"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { Breadcrumbs } from "@/components/catalog/breadcrumbs";
import { ProductGrid } from "@/components/catalog/product-grid";
import { CartItems } from "@/components/cart/cart-items";
import { OrderSummary } from "@/components/cart/order-summary";
import { ShippingProgress } from "@/components/cart/shipping-progress";
import { useStore } from "@/components/providers/store-provider";

export function CartPageView() {
  const { cart, cartCount, hydrated } = useStore();
  const recommended = PRODUCTS.slice(1, 6);

  return (
    <div className="w-full pb-24 md:pb-8 font-sans">
      {/* Breadcrumbs */}
      <div className="hidden md:block bg-surface-container-lowest border-b border-outline-variant/40 px-3 md:px-4 lg:px-10 py-3">
        <div className="max-w-[1440px] mx-auto">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Shopping Cart" }]}
            countBadge={hydrated ? `${cartCount} items` : undefined}
          />
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-3 md:px-4 lg:px-10 py-6 space-y-8">
        {!hydrated ? (
          <div className="bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/40 text-center text-[14px] text-on-surface-variant">
            Loading your cart...
          </div>
        ) : cart.length === 0 ? (
          /* Distinct Empty Cart State */
          <div
            data-testid="empty-cart-state"
            className="bg-surface-container-lowest rounded-2xl p-8 sm:p-12 text-center border border-outline-variant/50 shadow-xs space-y-4 max-w-2xl mx-auto"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-primary-fixed/60 text-primary flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h1 className="font-display text-[22px] sm:text-[26px] font-bold text-on-surface">
              Your Me-Afro cart is empty
            </h1>
            <p className="text-[14px] text-on-surface-variant max-w-md mx-auto">
              Explore hand-carved baobab homeware, Adire silk garments, Fulani brasswork, and raw
              shea skincare crafted by cooperative African guilds.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/search?collection=best-sellers"
                className="px-6 py-2.5 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary font-display font-bold text-[14px] transition-colors"
              >
                Shop Best Sellers
              </Link>
              <Link
                href="/category/home-kitchen"
                className="px-6 py-2.5 rounded-full border border-outline-variant hover:bg-surface-container text-on-surface font-semibold text-[14px] transition-colors"
              >
                Browse Home &amp; Kitchen
              </Link>
            </div>
          </div>
        ) : (
          /* Filled Cart Layout matching Stitch f027ec0c & Mobile Reference */
          <div className="space-y-5">
            <h1 className="font-sans md:font-display text-[20px] sm:text-[26px] font-bold text-on-surface">
              <span className="md:hidden">Cart</span>
              <span className="hidden md:inline">Shopping Cart</span> ({cartCount})
            </h1>

            <ShippingProgress />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8">
                <CartItems />
              </div>
              <div className="lg:col-span-4">
                <OrderSummary />
              </div>
            </div>
          </div>
        )}

        {/* Recommended Products Shelf ("Items you may want to add") */}
        <section className="pt-4 border-t border-outline-variant/50 space-y-4">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-[19px] sm:text-[22px] font-bold text-on-surface">
              Items you may want to add
            </h2>
          </div>
          <ProductGrid products={recommended} columns={5} />
        </section>
      </div>
    </div>
  );
}
