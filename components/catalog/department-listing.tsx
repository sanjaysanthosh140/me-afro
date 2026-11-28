"use client";

import { useMemo, useState } from "react";
import { PRODUCTS } from "@/data/catalog";
import { Breadcrumbs } from "@/components/catalog/breadcrumbs";
import {
  CatalogFilters,
  type ActiveFilterState,
} from "@/components/catalog/catalog-filters";
import { ProductGrid } from "@/components/catalog/product-grid";
import { SubcategoryRail } from "@/components/catalog/subcategory-rail";
import { MobileDepartmentSidebar } from "@/components/catalog/mobile-department-sidebar";
import type { Department } from "@/types/store";

interface DepartmentListingProps {
  department: Department;
}

export function DepartmentListing({ department }: DepartmentListingProps) {
  const [filters, setFilters] = useState<ActiveFilterState>({
    sort: "relevance",
    color: "",
    material: "",
    technique: "",
    maxPrice: null,
  });

  const baseProducts = useMemo(() => {
    return PRODUCTS.filter((p) => p.departmentSlug === department.slug);
  }, [department.slug]);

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
      {/* Breadcrumb & Department Header */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/40 px-3 md:px-4 lg:px-10 py-3">
        <div className="max-w-[1440px] mx-auto space-y-1.5">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: department.name }]}
            countBadge={department.tagline}
          />
          <h1 className="font-sans md:font-display text-[22px] sm:text-[26px] font-bold text-on-surface">
            {department.name}
          </h1>
        </div>
      </div>

      <div className="md:hidden grid grid-cols-[minmax(92px,26vw)_minmax(0,1fr)] items-start border-t border-outline-variant/40">
        <MobileDepartmentSidebar activeSlug={department.slug} />
        <div className="min-w-0">
          <h2 className="px-2 pt-3 text-[14px] font-semibold text-on-surface">Shop by category</h2>
          <SubcategoryRail department={department} navigateOnClick mobileLayout="grid" />
          <CatalogFilters
            filters={filters}
            facets={facets}
            totalMatching={visibleProducts.length}
            onChange={setFilters}
          />
          <div className="px-2 py-3">
            <h2 className="mb-2.5 text-[14px] font-semibold text-on-surface">Trending items</h2>
            {visibleProducts.length === 0 ? (
              <p className="py-8 text-center text-[13px] text-on-surface-variant">
                No products match these filters.
              </p>
            ) : (
              <ProductGrid products={visibleProducts} sidebarLayout />
            )}
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        <SubcategoryRail department={department} navigateOnClick />
        <CatalogFilters
          filters={filters}
          facets={facets}
          totalMatching={visibleProducts.length}
          onChange={setFilters}
        />
        <div className="max-w-[1440px] mx-auto px-3 md:px-4 lg:px-10 py-5">
        {visibleProducts.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-2xl p-8 text-center border border-outline-variant/50">
            <p className="font-display font-bold text-[18px] text-on-surface mb-1">
              No matching pieces for these filters
            </p>
            <p className="text-[13px] text-on-surface-variant mb-4">
              Try widening your material or price range.
            </p>
            <button
              type="button"
              onClick={() =>
                setFilters({
                  sort: "relevance",
                  color: "",
                  material: "",
                  technique: "",
                  maxPrice: null,
                })
              }
              className="px-5 py-2 rounded-full bg-primary text-on-primary text-[13px] font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <ProductGrid products={visibleProducts} columns={5} />
        )}
        </div>
      </div>
    </div>
  );
}
