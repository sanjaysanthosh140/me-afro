"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronRight, Search, X } from "lucide-react";
import { DEPARTMENTS, FEATURED_MENU_HIGHLIGHTS } from "@/data/categories";
import { PRODUCTS } from "@/data/catalog";
import { ProductGrid } from "@/components/catalog/product-grid";

interface CategoryMenuProps {
  open: boolean;
  onClose: () => void;
  restoreFocusTo?: React.RefObject<HTMLButtonElement | null>;
}

type MenuKey = "featured" | string;

export function CategoryMenu({ open, onClose, restoreFocusTo }: CategoryMenuProps) {
  if (!open) return null;
  return (
    <CategoryMenuContent
      onClose={onClose}
      restoreFocusTo={restoreFocusTo}
    />
  );
}

function CategoryMenuContent({
  onClose,
  restoreFocusTo,
}: Omit<CategoryMenuProps, "open">) {
  const [activeKey, setActiveKey] = useState<MenuKey>("featured");
  const [mobileSearch, setMobileSearch] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        restoreFocusTo?.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, restoreFocusTo]);

  const activeDepartment = useMemo(
    () => (activeKey === "featured" ? null : DEPARTMENTS.find((d) => d.slug === activeKey) ?? null),
    [activeKey]
  );

  const rightTiles = useMemo(() => {
    if (activeKey === "featured") return FEATURED_MENU_HIGHLIGHTS;
    return activeDepartment?.subcategories ?? [];
  }, [activeKey, activeDepartment]);

  const filteredMobileTiles = useMemo(() => {
    const q = mobileSearch.trim().toLowerCase();
    if (!q) return rightTiles;
    return DEPARTMENTS.flatMap((d) => d.subcategories).filter((s) =>
      s.name.toLowerCase().includes(q)
    );
  }, [mobileSearch, rightTiles]);

  const mobileProducts = useMemo(() => {
    const departmentProducts = activeDepartment
      ? PRODUCTS.filter((product) => product.departmentSlug === activeDepartment.slug)
      : PRODUCTS.filter((product) => product.isBestSeller);
    return [...departmentProducts]
      .sort((a, b) => b.soldCount - a.soldCount)
      .slice(0, 8);
  }, [activeDepartment]);

  const shopAllHref =
    activeKey === "featured" ? "/search?collection=best-sellers" : `/category/${activeKey}`;
  const shopAllLabel =
    activeKey === "featured"
      ? "Shop all Featured"
      : `Shop all ${activeDepartment?.name ?? "Department"}`;

  return (
    <>
      {/* Desktop Two-Panel Overlay anchored below header with page visible underneath */}
      <div
        className="hidden md:block fixed inset-0 top-[96px] lg:top-[122px] z-40"
        aria-modal="true"
        role="dialog"
        aria-label="Browse Categories"
      >
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
          onClick={() => {
            onClose();
            restoreFocusTo?.current?.focus();
          }}
        />
        <div className="relative max-w-[1140px] mx-auto px-4 lg:px-10">
          <div className="bg-surface-container-lowest rounded-b-2xl shadow-2xl border border-t-0 border-outline-variant/60 overflow-hidden grid grid-cols-[240px_1fr] max-h-[540px]">
            {/* Left Panel: Parent Departments */}
            <div
              className="bg-surface-container-low border-r border-outline-variant/40 overflow-y-auto py-2"
              role="tablist"
              aria-orientation="vertical"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeKey === "featured"}
                onMouseEnter={() => setActiveKey("featured")}
                onFocus={() => setActiveKey("featured")}
                onClick={() => setActiveKey("featured")}
                className={`w-full px-4 py-2.5 text-left text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                  activeKey === "featured"
                    ? "bg-surface-container-lowest text-primary font-bold border-l-4 border-secondary-container"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  Featured
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </button>

              {DEPARTMENTS.map((dept) => {
                const isActive = activeKey === dept.slug;
                return (
                  <Link
                    key={dept.slug}
                    href={`/category/${dept.slug}`}
                    aria-current={isActive ? "page" : undefined}
                    onMouseEnter={() => setActiveKey(dept.slug)}
                    onFocus={() => setActiveKey(dept.slug)}
                    onClick={onClose}
                    className={`w-full px-4 py-2.5 text-left text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                      isActive
                        ? "bg-surface-container-lowest text-primary font-bold border-l-4 border-secondary-container"
                        : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                    }`}
                  >
                    <span className="truncate">{dept.name}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                  </Link>
                );
              })}
            </div>

            {/* Right Panel: Active Parent Child Image Grid + Shop All */}
            <div className="p-5 overflow-y-auto bg-surface-container-lowest">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-outline-variant/40">
                <div>
                  <h2 className="font-display font-bold text-[17px] text-on-surface">
                    {activeKey === "featured"
                      ? "Featured Across All Guilds"
                      : activeDepartment?.name}
                  </h2>
                  <p className="text-[12px] text-on-surface-variant">
                    {activeKey === "featured"
                      ? "Curated highlights from African artisans and workshops"
                      : activeDepartment?.tagline}
                  </p>
                </div>
                <Link
                  href={shopAllHref}
                  onClick={onClose}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:text-secondary transition-colors px-3 py-1.5 rounded-full bg-primary-fixed/40 hover:bg-primary-fixed/70"
                >
                  <span>{shopAllLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {rightTiles.map((sub) => (
                  <Link
                    key={`${sub.parentSlug}-${sub.slug}`}
                    href={`/category/${sub.parentSlug}/${sub.slug}`}
                    onClick={onClose}
                    className="group flex flex-col items-center text-center gap-2 p-1.5 rounded-xl hover:bg-surface-container-low transition-colors"
                  >
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-surface-container border border-outline-variant/40 group-hover:border-secondary-container group-hover:ring-2 group-hover:ring-secondary-container/40 transition-all">
                      <img
                        src={sub.image}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <span className="text-[12px] leading-tight font-medium text-on-surface group-hover:text-primary line-clamp-2">
                      {sub.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Full-Screen Touch Categories Directory (matching mobile reference screenshot) */}
      <div
        className="md:hidden fixed inset-0 z-50 bg-surface-container-lowest flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Categories Directory"
      >
        <div className="px-3 py-2.5 border-b border-outline-variant/40 flex items-center gap-2 bg-primary-container text-on-primary">
          <div className="flex-1 flex items-center bg-surface-container-lowest text-on-surface rounded-full px-3 py-1.5">
            <Search className="w-4 h-4 text-outline shrink-0 mr-2" />
            <input
              type="text"
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
              placeholder="Find category or craft..."
              className="w-full bg-transparent text-[13px] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close categories"
            className="p-1.5 rounded-full hover:bg-primary/60 text-on-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

          <div className="flex-1 grid grid-cols-[minmax(96px,26vw)_minmax(0,1fr)] min-h-0">
          {/* Left parent column */}
          <div className="bg-surface-container-low overflow-y-auto border-r border-outline-variant/30 py-1">
            <button
              type="button"
              onClick={() => {
                setActiveKey("featured");
                setMobileSearch("");
              }}
              className={`w-full px-2.5 py-3 text-left text-[12px] leading-snug border-l-3 ${
                activeKey === "featured"
                  ? "bg-surface-container-lowest text-primary font-bold border-secondary-container"
                  : "border-transparent text-on-surface-variant"
              }`}
            >
              Featured
            </button>
            {DEPARTMENTS.map((dept) => {
              const active = activeKey === dept.slug;
              return (
                <button
                  key={dept.slug}
                  type="button"
                  onClick={() => {
                    setActiveKey(dept.slug);
                    setMobileSearch("");
                  }}
                  className={`w-full px-2.5 py-3 text-left text-[12px] leading-snug border-l-3 ${
                    active
                      ? "bg-surface-container-lowest text-primary font-bold border-secondary-container"
                      : "border-transparent text-on-surface-variant"
                  }`}
                >
                  {dept.name}
                </button>
              );
            })}
          </div>

          {/* Right 3-col circular child category tiles */}
          <div className="overflow-y-auto p-3 pb-safe">
            <div className="flex items-center justify-between mb-3">
              <span className="font-sans font-semibold text-[14px] text-on-surface">
                {mobileSearch.trim()
                  ? "Matching Categories"
                  : activeKey === "featured"
                    ? "Featured Crafts"
                    : activeDepartment?.name}
              </span>
              {!mobileSearch.trim() && (
                <Link
                  href={shopAllHref}
                  onClick={onClose}
                  className="text-[12px] font-semibold text-primary inline-flex items-center gap-0.5"
                >
                  Shop all <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

            <div className="grid grid-cols-3 gap-x-2.5 gap-y-4">
              {filteredMobileTiles.map((sub) => (
                <Link
                  key={`mob-${sub.parentSlug}-${sub.slug}`}
                  href={`/category/${sub.parentSlug}/${sub.slug}`}
                  onClick={onClose}
                  className="flex flex-col items-center text-center gap-1.5"
                >
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-surface-container border border-outline-variant/40">
                    <img
                      src={sub.image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[11px] leading-tight text-on-surface line-clamp-2">
                    {sub.name}
                  </span>
                </Link>
              ))}
            </div>

            {!mobileSearch.trim() && mobileProducts.length > 0 && (
              <section className="mt-6 border-t border-outline-variant/40 pt-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="text-[14px] font-semibold text-on-surface">Trending items</h2>
                  <span className="text-[11px] text-on-surface-variant">{mobileProducts.length} picks</span>
                </div>
                <ProductGrid
                  products={mobileProducts}
                  compact
                  sidebarLayout
                  onProductClick={onClose}
                />
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
