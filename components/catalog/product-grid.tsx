import { ProductCard } from "@/components/catalog/product-card";
import type { Product } from "@/types/store";

interface ProductGridProps {
  products: Product[];
  columns?: 5 | 6;
  compact?: boolean;
  sidebarLayout?: boolean;
  onProductClick?: () => void;
}

export function ProductGrid({
  products,
  columns = 5,
  compact = false,
  sidebarLayout = false,
  onProductClick,
}: ProductGridProps) {
  const gridColsClass = sidebarLayout
    ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
    : columns === 6
      ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
      : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5";

  return (
    <div className={`grid ${gridColsClass} gap-2 md:gap-4`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          compact={compact}
          onProductClick={onProductClick}
        />
      ))}
    </div>
  );
}
