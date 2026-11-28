"use client";

import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import type { Department } from "@/types/store";

interface SubcategoryRailProps {
  department: Department;
  activeSubSlug?: string;
  selectedSubSlug?: string | null;
  onSelectSubcategory?: (slug: string | null) => void;
  navigateOnClick?: boolean;
  mobileLayout?: "rail" | "grid";
}

export function SubcategoryRail({
  department,
  activeSubSlug,
  selectedSubSlug,
  onSelectSubcategory,
  navigateOnClick = true,
  mobileLayout = "rail",
}: SubcategoryRailProps) {
  const effectiveActive = activeSubSlug ?? selectedSubSlug ?? null;
  const mobileGrid = mobileLayout === "grid";

  return (
    <div className="bg-surface-container-lowest border-b border-outline-variant/40">
      <div className="max-w-[1440px] mx-auto px-3 md:px-4 lg:px-10 py-3 md:py-4">
        {/* Mobile: Horizontally swipeable circular rail starting with "All" (matching phone reference) */}
        <div className={`${mobileGrid ? "grid grid-cols-3 gap-x-1.5 gap-y-4 p-2" : "flex items-start gap-3 overflow-x-auto no-scrollbar py-1"} md:hidden`}>
          {!mobileGrid && (navigateOnClick ? (
            <Link
              href={`/category/${department.slug}`}
              className="flex flex-col items-center gap-1.5 w-[66px] shrink-0 text-center"
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-colors ${
                  !effectiveActive
                    ? "bg-primary-container text-on-primary border-secondary-container"
                    : "bg-surface-container-low text-primary border-outline-variant/60"
                }`}
              >
                <LayoutGrid className="w-5 h-5" />
              </div>
              <span
                className={`text-[11px] leading-tight line-clamp-2 ${
                  !effectiveActive ? "font-bold text-primary" : "text-on-surface-variant"
                }`}
              >
                All
              </span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onSelectSubcategory?.(null)}
              className="flex flex-col items-center gap-1.5 w-[66px] shrink-0 text-center"
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-colors ${
                  !effectiveActive
                    ? "bg-primary-container text-on-primary border-secondary-container"
                    : "bg-surface-container-low text-primary border-outline-variant/60"
                }`}
              >
                <LayoutGrid className="w-5 h-5" />
              </div>
              <span
                className={`text-[11px] leading-tight ${
                  !effectiveActive ? "font-bold text-primary" : "text-on-surface-variant"
                }`}
              >
                All
              </span>
            </button>
          ))}

          {department.subcategories.map((sub) => {
            const isSelected = effectiveActive === sub.slug;
            const inner = (
              <>
                <div
                  className={`w-14 h-14 rounded-full overflow-hidden border-2 transition-all ${
                    isSelected
                      ? "border-secondary-container ring-2 ring-secondary-container/40"
                      : "border-outline-variant/50"
                  }`}
                >
                  <img
                    src={sub.image}
                    alt={sub.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className={`text-[11px] leading-tight line-clamp-2 ${
                    isSelected ? "font-bold text-primary" : "text-on-surface"
                  }`}
                >
                  {sub.name}
                </span>
              </>
            );
            return navigateOnClick ? (
              <Link
                key={sub.slug}
                href={`/category/${department.slug}/${sub.slug}`}
                className={`flex flex-col items-center gap-1.5 text-center ${mobileGrid ? "min-w-0 px-0.5" : "w-[66px] shrink-0"}`}
              >
                {inner}
              </Link>
            ) : (
              <button
                key={sub.slug}
                type="button"
                onClick={() => onSelectSubcategory?.(sub.slug)}
                className={`flex flex-col items-center gap-1.5 text-center ${mobileGrid ? "min-w-0 px-0.5" : "w-[66px] shrink-0"}`}
              >
                {inner}
              </button>
            );
          })}
        </div>

        {/* Desktop: Dense multi-column circular subcategory showcase matching Stitch Department frame */}
        <div className="hidden md:grid grid-cols-5 lg:grid-cols-7 xl:grid-cols-10 gap-3.5">
          {department.subcategories.map((sub) => {
            const isSelected = effectiveActive === sub.slug;
            const content = (
              <>
                <div
                  className={`w-16 h-16 lg:w-[70px] lg:h-[70px] rounded-full overflow-hidden border-2 transition-all bg-surface-container ${
                    isSelected
                      ? "border-secondary-container ring-3 ring-secondary-container/35 scale-105"
                      : "border-transparent group-hover:border-primary/60"
                  }`}
                >
                  <img
                    src={sub.image}
                    alt={sub.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span
                  className={`text-[11.5px] leading-snug text-center line-clamp-2 ${
                    isSelected
                      ? "font-bold text-primary"
                      : "font-medium text-on-surface group-hover:text-primary"
                  }`}
                >
                  {sub.name}
                </span>
              </>
            );

            return navigateOnClick ? (
              <Link
                key={sub.slug}
                href={`/category/${department.slug}/${sub.slug}`}
                className="group flex flex-col items-center gap-1.5 p-1 rounded-xl hover:bg-surface-container-low transition-colors"
              >
                {content}
              </Link>
            ) : (
              <button
                key={sub.slug}
                type="button"
                onClick={() => onSelectSubcategory?.(isSelected ? null : sub.slug)}
                className="group flex flex-col items-center gap-1.5 p-1 rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                {content}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
