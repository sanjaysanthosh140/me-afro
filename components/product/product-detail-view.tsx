"use client";

import { useState } from "react";
import { Breadcrumbs } from "@/components/catalog/breadcrumbs";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductBuyBox } from "@/components/product/product-buy-box";
import { ProductStory } from "@/components/product/product-story";
import { ProductReviews } from "@/components/product/product-reviews";
import { RelatedProducts } from "@/components/product/related-products";
import type { Product, ProductVariant } from "@/types/store";

interface ProductDetailViewProps {
  product: Product;
  related: Product[];
}

export function ProductDetailView({ product, related }: ProductDetailViewProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0]
  );
  const [activeImage, setActiveImage] = useState<string>(
    product.variants[0]?.image || product.image
  );

  const handleSelectVariant = (variant: ProductVariant) => {
    setSelectedVariant(variant);
    if (variant.image) {
      setActiveImage(variant.image);
    }
  };

  return (
    <div className="w-full pb-14 md:pb-6 font-sans">
      {/* Breadcrumb Bar */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/40 px-3 md:px-4 lg:px-10 py-3">
        <div className="max-w-[1440px] mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              {
                label: product.departmentLabel,
                href: `/category/${product.departmentSlug}`,
              },
              { label: product.title },
            ]}
          />
        </div>
      </div>

      {/* Images, details, reviews, and purchase options */}
      <section className="max-w-[1440px] mx-auto px-3 md:px-4 lg:px-10 py-5 md:py-7">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)] gap-6 lg:gap-10 items-start">
          <div className="space-y-8 min-w-0">
            <ProductGallery
              title={product.title}
              images={product.gallery}
              activeImage={activeImage}
              onSelectImage={setActiveImage}
            />
            <ProductStory product={product} />
            <ProductReviews product={product} />
          </div>

          <aside className="min-w-0 lg:sticky lg:top-[156px]">
            <ProductBuyBox
              product={product}
              selectedVariant={selectedVariant}
              onSelectVariant={handleSelectVariant}
            />
          </aside>
        </div>
      </section>

      {/* Related products */}
      <RelatedProducts products={related} />
    </div>
  );
}
