import { DEPARTMENTS, getDepartmentBySlug, getSubcategoryBySlugs } from "@/data/categories";
import { PRODUCTS, getProductBySlug } from "@/data/catalog";
import type {
  CatalogQueryParams,
  CatalogResponse,
  Department,
  Product,
} from "@/types/store";

/**
 * API-ready Catalog Service.
 * Currently backed by local typed Stitch/Me-Afro catalog modules (`data/`).
 * Replace these functions with `fetch(...)` calls to your backend REST/GraphQL endpoints without changing UI callers.
 */
export async function fetchDepartments(): Promise<Department[]> {
  return DEPARTMENTS;
}

export async function fetchDepartment(slug: string) {
  return getDepartmentBySlug(slug) ?? null;
}

export async function fetchSubcategory(deptSlug: string, subSlug: string) {
  return getSubcategoryBySlugs(deptSlug, subSlug);
}

export async function fetchProductDetail(slug: string): Promise<Product | null> {
  return getProductBySlug(slug) ?? null;
}

export async function fetchRelatedProducts(product: Product, limit = 5): Promise<Product[]> {
  const candidates = PRODUCTS.filter((p) => p.id !== product.id);
  const sameDept = candidates.filter((p) => p.departmentSlug === product.departmentSlug);
  const others = candidates.filter((p) => p.departmentSlug !== product.departmentSlug);
  return [...sameDept, ...others].slice(0, limit);
}

export async function queryCatalog(params: CatalogQueryParams = {}): Promise<CatalogResponse> {
  const {
    department,
    subcategory,
    query,
    interest,
    collection,
    color,
    material,
    technique,
    guild,
    maxPrice,
    minRating,
    sort = "relevance",
    page = 1,
    limit = 24,
  } = params;

  let filtered = [...PRODUCTS];

  if (department && department !== "all") {
    filtered = filtered.filter((p) => p.departmentSlug === department);
  }
  if (subcategory) {
    filtered = filtered.filter((p) => p.subcategorySlug === subcategory);
  }
  if (interest && interest !== "all") {
    filtered = filtered.filter((p) => p.interestTags.includes(interest));
  }
  if (collection === "best-sellers") {
    filtered = filtered.filter((p) => p.isBestSeller || p.soldCount >= 1000);
  } else if (collection === "five-star-rated") {
    filtered = filtered.filter((p) => p.rating >= 4.9 || p.isFiveStar);
  } else if (collection === "new-arrivals") {
    filtered = filtered.filter((p) => p.isNewArrival || p.rating >= 4.8);
  } else if (collection === "deals") {
    filtered = filtered.filter((p) => p.isDeal || (p.compareAtPrice ?? 0) > p.price);
  }

  if (query && query.trim().length > 0) {
    const q = query.trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.departmentLabel.toLowerCase().includes(q) ||
        p.guildName.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.originCountry.toLowerCase().includes(q) ||
        p.technique.toLowerCase().includes(q)
    );
  }

  // Facets computed before attribute narrowing
  const facets = {
    colors: Array.from(new Set(filtered.map((p) => p.color))),
    materials: Array.from(new Set(filtered.map((p) => p.material))),
    techniques: Array.from(new Set(filtered.map((p) => p.technique))),
    guilds: Array.from(new Set(filtered.map((p) => p.guildName))),
  };

  if (color) filtered = filtered.filter((p) => p.color === color);
  if (material) filtered = filtered.filter((p) => p.material === material);
  if (technique) filtered = filtered.filter((p) => p.technique === technique);
  if (guild) filtered = filtered.filter((p) => p.guildName === guild);
  if (typeof maxPrice === "number") {
    filtered = filtered.filter((p) => p.price <= maxPrice);
  }
  if (typeof minRating === "number") {
    filtered = filtered.filter((p) => p.rating >= minRating);
  }

  // Sort
  if (sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
  } else if (sort === "bestselling") {
    filtered.sort((a, b) => b.soldCount - a.soldCount);
  } else if (sort === "newest") {
    filtered.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
  }

  const total = filtered.length;
  const start = 0;
  const end = page * limit;
  const items = filtered.slice(start, end);

  return {
    items,
    total,
    page,
    hasMore: end < total,
    facets,
  };
}
