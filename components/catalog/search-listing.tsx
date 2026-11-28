"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { DEPARTMENTS } from "@/data/categories";
import { PRODUCTS } from "@/data/catalog";
import { Breadcrumbs } from "@/components/catalog/breadcrumbs";
import {
  CatalogFilters,
  type ActiveFilterState,
} from "@/components/catalog/catalog-filters";
import { ProductGrid } from "@/components/catalog/product-grid";

const COLLECTION_TITLES: Record<string, string> = {
  "best-sellers": "Best Sellers",
  "five-star-rated": "5-Star Rated Crafts",
  "new-arrivals": "New Guild Arrivals",
  deals: "Flash Guild Deals",
};

export function SearchListing() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const deptSlug = searchParams.get("dept") ?? "all";
  const collection = searchParams.get("collection") ?? "";

  const [filters, setFilters] = useState<ActiveFilterState>({
    sort: "relevance",
    color: "",
    material: "",
    technique: "",
    maxPrice: null,
  });

  const baseMatches = useMemo(() => {
    let list = [...PRODUCTS];
    if (deptSlug && deptSlug !== "all") {
      list = list.filter((p) => p.departmentSlug === deptSlug);
    }
    if (collection === "best-sellers") {
      list = list.filter((p) => p.isBestSeller || p.soldCount >= 1000);
    } else if (collection === "five-star-rated") {
      list = list.filter((p) => p.rating >= 4.9 || p.isFiveStar);
    } else if (collection === "new-arrivals") {
      list = list.filter((p) => p.isNewArrival || p.rating >= 4.8);
    } else if (collection === "deals") {
      list = list.filter((p) => p.isDeal);
    }
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.departmentLabel.toLowerCase().includes(q) ||
          p.guildName.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.originCountry.toLowerCase().includes(q)
      );
    }
    return list;
  }, [query, deptSlug, collection]);

  const facets = useMemo(
    () => ({
      colors: Array.from(new Set(baseMatches.map((p) => p.color))),
      materials: Array.from(new Set(baseMatches.map((p) => p.material))),
      techniques: Array.from(new Set(baseMatches.map((p) => p.technique))),
    }),
    [baseMatches]
  );

  const visibleProducts = useMemo(() => {
    let list = [...baseMatches];
    if (filters.color) list = list.filter((p) => p.color === filters.color);
    if (filters.material) list = list.filter((p) => p.material === filters.material);
    if (filters.technique) list = list.filter((p) => p.technique === filters.technique);
    if (filters.maxPrice !== null) list = list.filter((p) => p.price <= filters.maxPrice!);

    if (filters.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (filters.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (filters.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    else if (filters.sort === "bestselling") list.sort((a, b) => b.soldCount - a.soldCount);
    return list;
  }, [baseMatches, filters]);

  const pageHeading = query
    ? `Results for "${query}"`
    : COLLECTION_TITLES[collection] ?? "All Artisanal Crafts";

  const deptObj = DEPARTMENTS.find((d) => d.slug === deptSlug);

  return (
    <div className="w-full">
      <div className="bg-surface-container-lowest border-b border-outline-variant/40 px-3 md:px-4 lg:px-10 py-3">
        <div className="max-w-[1440px] mx-auto space-y-1.5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              ...(deptObj ? [{ label: deptObj.name, href: `/category/${deptObj.slug}` }] : []),
              { label: pageHeading },
            ]}
            countBadge={`${visibleProducts.length} items`}
          />
          <h1 className="font-display text-[22px] sm:text-[26px] font-bold text-on-surface">
            {pageHeading}
          </h1>
        </div>
      </div>

      <CatalogFilters
        filters={filters}
        facets={facets}
        totalMatching={visibleProducts.length}
        onChange={setFilters}
      />

      <div className="max-w-[1440px] mx-auto px-3 md:px-4 lg:px-10 py-6">
        {visibleProducts.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-2xl p-8 sm:p-12 text-center border border-outline-variant/50 max-w-xl mx-auto">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
              <SearchX className="w-7 h-7" />
            </div>
            <h2 className="font-display font-bold text-[20px] text-on-surface mb-1">
              No matching crafts found
            </h2>
            <p className="text-[13px] text-on-surface-variant mb-5">
              Try searching for terms like &ldquo;Baobab&rdquo;, &ldquo;Shea&rdquo;,
              &ldquo;Soapstone&rdquo;, or &ldquo;Adire&rdquo;, or browse all best sellers.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              <Link
                href="/search?collection=best-sellers"
                className="px-5 py-2.5 rounded-full bg-secondary-container text-on-secondary-container font-bold text-[13px]"
              >
                Browse Best Sellers
              </Link>
              <Link
                href="/category/home-kitchen"
                className="px-5 py-2.5 rounded-full border border-outline-variant text-on-surface font-semibold text-[13px]"
              >
                Explore Home &amp; Kitchen
              </Link>
            </div>
          </div>
        ) : (
          <ProductGrid products={visibleProducts} columns={5} />
        )}
      </div>
    </div>
  );
}
