import { STORE_CONFIG } from "@/lib/config/store";

export function formatPrice(amount: number, symbol: string = STORE_CONFIG.currencySymbol): string {
  return `${symbol}${amount.toFixed(2)}`;
}

export function calcDiscountPercent(price: number, compareAtPrice?: number): number | null {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function formatCompactNumber(value: number): string {
  if (value >= 1000) {
    const k = value / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return String(value);
}
