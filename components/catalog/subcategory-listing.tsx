"use client";

import { useMemo, useState } from "react";
import { PRODUCTS } from "@/data/catalog";
import { Breadcrumbs } from "@/components/catalog/breadcrumbs";
import {
  CatalogFilters,
  type ActiveFilterState,
} from "@/components/catalog/catalog-filters";
import { ProductGrid } from "@/components/catalog/product-grid";
import { MobileDepartmentSidebar } from "@/components/catalog/mobile-department-sidebar";
import type { Department, Subcategory } from "@/types/store";

interface SubcategoryListingProps {
  department: Department;
  subcategory: Subcategory;
}

export function SubcategoryListing({
  department,
  subcategory,
}: SubcategoryListingProps) {
  const [filters, setFilters] = useState<ActiveFilterState>({
    sort: "relevance",
    color: "",
    material: "",
    technique: "",
    maxPrice: null,
  });

  // Exact subcategory matches, plus curated sibling items from parent department if a sub is sparse
  const baseProducts = useMemo(() => {
    const exact = PRODUCTS.filter(
      (p) =>
        p.departmentSlug === department.slug && p.subcategorySlug === subcategory.slug
    );
    if (exact.length >= 4) return exact;
    const deptOthers = PRODUCTS.filter(
      (p) =>
        p.departmentSlug === department.slug && p.subcategorySlug !== subcategory.slug
    );
    return [...exact, ...deptOthers];
  }, [department.slug, subcategory.slug]);

  const facets = useMemo(
    () => ({
      colors: Array.from(new Set(baseProducts.map((p) => p.color))),
      materials: Array.from(new Set(baseProducts.map((p) => p.material))),
      techniques: Array.from(new Set(baseProducts.map((p) => p.technique))),
    }),
    [baseProducts]
  );

  const visibleProducts = useMemo(() => {
    let list = [...baseProducts];
    if (filters.color) list = list.filter((p) => p.color === filters.color);
    if (filters.material) list = list.filter((p) => p.material === filters.material);
    if (filters.technique) list = list.filter((p) => p.technique === filters.technique);
    if (filters.maxPrice !== null) {
      list = list.filter((p) => p.price <= filters.maxPrice!);
    }

    if (filters.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (filters.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (filters.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    else if (filters.sort === "bestselling") list.sort((a, b) => b.soldCount - a.soldCount);

    return list;
  }, [baseProducts, filters]);

  return (
    <div className="w-full font-sans">
      {/* Breadcrumb & Subcategory Heading */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/40 px-3 md:px-4 lg:px-10 py-3">
        <div className="max-w-[1440px] mx-auto space-y-2">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: department.name, href: `/category/${department.slug}` },
              { label: subcategory.name },
            ]}
            countBadge={subcategory.itemCountLabel}
          />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h1 className="font-sans md:font-display text-[22px] sm:text-[26px] font-bold text-on-surface">
                {subcategory.name}
              </h1>
              <p className="text-[13px] text-on-surface-variant">{subcategory.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden grid grid-cols-[minmax(92px,26vw)_minmax(0,1fr)] items-start border-t border-outline-variant/40">
        <MobileDepartmentSidebar activeSlug={department.slug} />
        <div className="min-w-0">
          <CatalogFilters
            filters={filters}
            facets={facets}
            totalMatching={visibleProducts.length}
            onChange={setFilters}
          />
          <div className="px-2 py-3">
            <h2 className="mb-2.5 text-[14px] font-semibold text-on-surface">Trending items</h2>
            <ProductGrid products={visibleProducts} sidebarLayout />
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        <CatalogFilters
          filters={filters}
          facets={facets}
          totalMatching={visibleProducts.length}
          onChange={setFilters}
        />
        <div className="max-w-[1440px] mx-auto px-3 md:px-4 lg:px-10 py-6">
          <ProductGrid products={visibleProducts} columns={5} />
        </div>
      </div>
    </div>
  );
}
