export interface ProductVariant {
  id: string;
  name: string;
  optionLabel: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
  stockCount: number;
  sku: string;
}

export interface ProductReview {
  id: string;
  author: string;
  countryCode: string;
  countryFlag: string;
  date: string;
  rating: number;
  variantPurchased: string;
  comment: string;
  helpfulCount: number;
  photos?: string[];
  verified: boolean;
}

export interface ProductDetailHighlight {
  title: string;
  subtitle: string;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  departmentSlug: string;
  subcategorySlug: string;
  departmentLabel: string;
  guildName: string;
  guildRegion: string;
  originCountry: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewsCount: number;
  reviewsCountLabel: string;
  soldCount: number;
  soldLabel: string;
  badge?: string;
  badgeTone?: "secondary" | "tertiary" | "error" | "dark";
  lowestPriceGuarantee?: boolean;
  ecoPack?: boolean;
  isDeal?: boolean;
  isBestSeller?: boolean;
  isFiveStar?: boolean;
  isNewArrival?: boolean;
  interestTags: string[];
  material: string;
  technique: string;
  color: string;
  roomSpace?: string;
  image: string;
  gallery: string[];
  variantDimension: string;
  variants: ProductVariant[];
  specs: ProductSpec[];
  craftHighlights?: ProductDetailHighlight[];
  story: string;
  reviews: ProductReview[];
  dealEndsAt?: string;
}

export interface Subcategory {
  slug: string;
  name: string;
  parentSlug: string;
  image: string;
  itemCountLabel: string;
  description: string;
}

export interface Department {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  itemCountLabel: string;
  image: string;
  featuredInMenu: boolean;
  subcategories: Subcategory[];
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  title: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  guildName: string;
  variantId: string;
  variantName: string;
  quantity: number;
  selected: boolean;
  inStock: boolean;
}

export interface SavedCartItem {
  productId: string;
  slug: string;
  title: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  guildName: string;
  variantId: string;
  variantName: string;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  isDemo: true;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
}

export type PaymentMethodType = "online_demo" | "cod_demo";

export interface DemoOrder {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethodType;
  shippingAddress: ShippingAddress;
  status: "Confirmed (Demo)";
}

export type SortOption =
  | "relevance"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "bestselling"
  | "newest";

export interface CatalogQueryParams {
  department?: string;
  subcategory?: string;
  query?: string;
  interest?: string;
  collection?: "best-sellers" | "five-star-rated" | "new-arrivals" | "deals";
  color?: string;
  material?: string;
  technique?: string;
  guild?: string;
  maxPrice?: number;
  minRating?: number;
  sort?: SortOption;
  page?: number;
  limit?: number;
}

export interface CatalogResponse {
  items: Product[];
  total: number;
  page: number;
  hasMore: boolean;
  facets: {
    colors: string[];
    materials: string[];
    techniques: string[];
    guilds: string[];
  };
}
