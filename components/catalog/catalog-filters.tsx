"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, SlidersHorizontal, X } from "lucide-react";
import type { SortOption } from "@/types/store";

export interface ActiveFilterState {
  sort: SortOption;
  color: string;
  material: string;
  technique: string;
  maxPrice: number | null;
}

interface CatalogFiltersProps {
  filters: ActiveFilterState;
  facets: {
    colors: string[];
    materials: string[];
    techniques: string[];
  };
  totalMatching: number;
  onChange: (next: ActiveFilterState) => void;
}

const SORT_LABELS: Record<SortOption, string> = {
  relevance: "Relevance",
  bestselling: "Best Selling",
  rating: "Top Rated",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  newest: "New Arrivals",
};

const PRICE_BUCKETS: { label: string; value: number | null }[] = [
  { label: "Any Price", value: null },
  { label: "Under CA$20", value: 20 },
  { label: "Under CA$35", value: 35 },
  { label: "Under CA$60", value: 60 },
];

export function CatalogFilters({
  filters,
  facets,
  totalMatching,
  onChange,
}: CatalogFiltersProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draft, setDraft] = useState<ActiveFilterState>(filters);
  const [openDropdown, setOpenDropdown] = useState<"material" | "technique" | "price" | null>(null);

  const activeCount =
    (filters.color ? 1 : 0) +
    (filters.material ? 1 : 0) +
    (filters.technique ? 1 : 0) +
    (filters.maxPrice !== null ? 1 : 0);

  const handleOpenDrawer = () => {
    setDraft(filters);
    setDrawerOpen(true);
  };

  const handleClearAll = () => {
    const cleared: ActiveFilterState = {
      sort: "relevance",
      color: "",
      material: "",
      technique: "",
      maxPrice: null,
    };
    setDraft(cleared);
    onChange(cleared);
    setDrawerOpen(false);
  };

  const handleDropdownToggle = (dropdown: "material" | "technique" | "price") => {
    setDraft(filters);
    setOpenDropdown((current) => (current === dropdown ? null : dropdown));
  };

  const handleDropdownReset = () => {
    setDraft({
      sort: "relevance",
      color: "",
      material: "",
      technique: "",
      maxPrice: null,
    });
  };

  const handleShowResults = () => {
    onChange(draft);
    setOpenDropdown(null);
  };

  const dropdownButtonClass = (active: boolean) =>
    `inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium border transition-colors shrink-0 cursor-pointer ${
      active
        ? "bg-surface-container text-on-surface border-outline-variant"
        : "bg-surface-container-low text-on-surface-variant border-transparent hover:bg-surface-container"
    }`;

  const optionClass = (selected: boolean) =>
    `px-4 py-2 rounded-full text-[13px] border transition-colors cursor-pointer ${
      selected
        ? "bg-primary-container text-on-primary border-primary-container font-semibold"
        : "bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container-low"
    }`;

  return (
    <>
      <div className="bg-surface-container-lowest border-b border-outline-variant/40 sticky top-[56px] md:top-[108px] z-20 shadow-[0_2px_8px_rgba(112,65,32,0.04)]">
        <div className="max-w-[1440px] mx-auto px-3 md:px-4 lg:px-10 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 flex-1">
            {/* Filters Drawer Button */}
            <button
              type="button"
              onClick={handleOpenDrawer}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors shrink-0 cursor-pointer border ${
                activeCount > 0
                  ? "bg-primary-container text-on-primary border-primary-container"
                  : "bg-surface-container-low hover:bg-surface-container text-on-surface border-outline-variant/60"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters{activeCount > 0 ? ` (${activeCount})` : ""}</span>
            </button>

            {/* Sort Select Pill */}
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/60 text-[13px] text-on-surface shrink-0">
              <span className="text-on-surface-variant hidden sm:inline">Sort:</span>
              <select
                aria-label="Sort products"
                value={filters.sort}
                onChange={(e) =>
                  onChange({ ...filters, sort: e.target.value as SortOption })
                }
                className="bg-transparent font-semibold text-on-surface focus:outline-none cursor-pointer"
              >
                {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                  <option key={key} value={key}>
                    {SORT_LABELS[key]}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              aria-expanded={openDropdown === "material"}
              onClick={() => handleDropdownToggle("material")}
              className={dropdownButtonClass(openDropdown === "material" || Boolean(filters.material))}
            >
              {filters.material ? `Material: ${filters.material}` : "Material: All"}
              {openDropdown === "material" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <button
              type="button"
              aria-expanded={openDropdown === "technique"}
              onClick={() => handleDropdownToggle("technique")}
              className={dropdownButtonClass(openDropdown === "technique" || Boolean(filters.technique))}
            >
              {filters.technique ? `Technique: ${filters.technique}` : "Technique: All"}
              {openDropdown === "technique" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <button
              type="button"
              aria-expanded={openDropdown === "price"}
              onClick={() => handleDropdownToggle("price")}
              className={dropdownButtonClass(openDropdown === "price" || filters.maxPrice !== null)}
            >
              {PRICE_BUCKETS.find((bucket) => bucket.value === filters.maxPrice)?.label ?? "Any Price"}
              {openDropdown === "price" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {activeCount > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="px-2.5 py-1 text-[12px] font-semibold text-primary hover:underline shrink-0 cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>

          <span className="hidden lg:inline text-[12px] text-on-surface-variant shrink-0">
            {totalMatching} item{totalMatching === 1 ? "" : "s"}
          </span>
        </div>

        {openDropdown && (
          <div className="max-w-[1440px] mx-auto px-3 md:px-4 lg:px-10 pb-0">
            <div className="border border-outline-variant/50 bg-surface-container-lowest shadow-sm">
              <div className="p-4 md:p-6 flex flex-wrap gap-2">
                {openDropdown === "material" && (
                  <>
                    <button type="button" onClick={() => setDraft({ ...draft, material: "" })} className={optionClass(!draft.material)}>All Materials</button>
                    {facets.materials.map((material) => (
                      <button key={material} type="button" onClick={() => setDraft({ ...draft, material: draft.material === material ? "" : material })} className={optionClass(draft.material === material)}>{material}</button>
                    ))}
                  </>
                )}
                {openDropdown === "technique" && (
                  <>
                    <button type="button" onClick={() => setDraft({ ...draft, technique: "" })} className={optionClass(!draft.technique)}>All Techniques</button>
                    {facets.techniques.map((technique) => (
                      <button key={technique} type="button" onClick={() => setDraft({ ...draft, technique: draft.technique === technique ? "" : technique })} className={optionClass(draft.technique === technique)}>{technique}</button>
                    ))}
                  </>
                )}
                {openDropdown === "price" && PRICE_BUCKETS.map((bucket) => (
                  <button key={bucket.label} type="button" onClick={() => setDraft({ ...draft, maxPrice: bucket.value })} className={optionClass(draft.maxPrice === bucket.value)}>{bucket.label}</button>
                ))}
              </div>
              <div className="border-t border-outline-variant/40 px-4 py-3 md:px-6 flex justify-end gap-2">
                <button type="button" onClick={handleDropdownReset} className="px-5 py-2 rounded-full border border-outline-variant text-[13px] font-semibold text-on-surface hover:bg-surface-container-low cursor-pointer">Reset</button>
                <button type="button" onClick={handleShowResults} className="px-5 py-2 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary text-[13px] font-bold cursor-pointer">Show {totalMatching} results</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Responsive Filter Drawer (Mobile bottom sheet / Desktop side modal) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Refine Products"
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
          />

          <div className="relative w-full md:w-[380px] md:h-full max-h-[85vh] md:max-h-full bg-surface-container-lowest rounded-t-2xl md:rounded-none flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-outline-variant/50">
              <h2 className="font-display font-bold text-[17px] text-on-surface">
                Filter Crafts
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
                className="p-1.5 rounded-full hover:bg-surface-container cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {/* Price Limit */}
              <div>
                <h3 className="text-[13px] font-bold text-on-surface mb-2">Price Range</h3>
                <div className="flex flex-wrap gap-2">
                  {PRICE_BUCKETS.map((b) => {
                    const selected = draft.maxPrice === b.value;
                    return (
                      <button
                        key={b.label}
                        type="button"
                        onClick={() => setDraft({ ...draft, maxPrice: b.value })}
                        className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border cursor-pointer ${
                          selected
                            ? "bg-primary-container text-on-primary border-primary-container"
                            : "bg-surface-container-low text-on-surface border-outline-variant/60"
                        }`}
                      >
                        {b.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color */}
              {facets.colors.length > 0 && (
                <div>
                  <h3 className="text-[13px] font-bold text-on-surface mb-2">Color &amp; Finish</h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, color: "" })}
                      className={`px-3 py-1.5 rounded-full text-[12px] border cursor-pointer ${
                        !draft.color
                          ? "bg-primary-container text-on-primary border-primary-container font-semibold"
                          : "bg-surface-container-low text-on-surface border-outline-variant/60"
                      }`}
                    >
                      All Colors
                    </button>
                    {facets.colors.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setDraft({ ...draft, color: draft.color === c ? "" : c })}
                        className={`px-3 py-1.5 rounded-full text-[12px] border cursor-pointer ${
                          draft.color === c
                            ? "bg-primary-container text-on-primary border-primary-container font-semibold"
                            : "bg-surface-container-low text-on-surface border-outline-variant/60"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Material */}
              {facets.materials.length > 0 && (
                <div>
                  <h3 className="text-[13px] font-bold text-on-surface mb-2">Material</h3>
                  <div className="flex flex-wrap gap-2">
                    {facets.materials.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() =>
                          setDraft({ ...draft, material: draft.material === m ? "" : m })
                        }
                        className={`px-3 py-1.5 rounded-full text-[12px] border cursor-pointer ${
                          draft.material === m
                            ? "bg-primary-container text-on-primary border-primary-container font-semibold"
                            : "bg-surface-container-low text-on-surface border-outline-variant/60"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-outline-variant/50 flex items-center gap-3 pb-safe">
              <button
                type="button"
                onClick={handleClearAll}
                className="flex-1 py-2.5 rounded-full border border-outline-variant text-[13px] font-semibold text-on-surface hover:bg-surface-container cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange(draft);
                  setDrawerOpen(false);
                }}
                className="flex-[1.5] py-2.5 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary font-display font-bold text-[14px] cursor-pointer"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
