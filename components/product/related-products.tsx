import { ProductGrid } from "@/components/catalog/product-grid";
import type { Product } from "@/types/store";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section className="max-w-[1440px] mx-auto px-3 md:px-4 lg:px-10 py-7 border-t border-outline-variant/50">
      <h2 className="text-[20px] sm:text-[24px] font-bold text-on-surface mb-4">
        Complete Your Heritage Space
      </h2>
      <ProductGrid products={products} columns={5} />
    </section>
  );
}
