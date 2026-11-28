import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/catalog";
import { fetchRelatedProducts } from "@/lib/api/catalog";
import { ProductDetailView } from "@/components/product/product-detail-view";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = await fetchRelatedProducts(product, 5);
  return <ProductDetailView product={product} related={related} />;
}
