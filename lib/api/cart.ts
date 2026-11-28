import type { CartItem, SavedCartItem } from "@/types/store";

const CART_STORAGE_KEY = "me-afro.cart.v1";
const SAVED_STORAGE_KEY = "me-afro.saved.v1";

/**
 * Storage-backed Cart API service adapter.
 * Structured asynchronously so swapping localStorage for server-side cart API calls is seamless.
 */
export const cartApi = {
  async loadCart(): Promise<CartItem[]> {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  async persistCart(items: CartItem[]): Promise<void> {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors in restricted browsing modes
    }
  },

  async loadSaved(): Promise<SavedCartItem[]> {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  async persistSaved(items: SavedCartItem[]): Promise<void> {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage failures
    }
  },
};
