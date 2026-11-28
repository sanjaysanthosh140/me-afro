"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { CURRENCY_OPTIONS, STORE_CONFIG, type ShippingCurrencyOption } from "@/lib/config/store";
import { authApi, ordersApi } from "@/lib/api/auth";
import { cartApi } from "@/lib/api/cart";
import type {
  CartItem,
  DemoOrder,
  DemoUser,
  PaymentMethodType,
  Product,
  ProductVariant,
  SavedCartItem,
  ShippingAddress,
} from "@/types/store";

interface StoreContextValue {
  hydrated: boolean;
  cart: CartItem[];
  savedItems: SavedCartItem[];
  cartCount: number;
  selectedItems: CartItem[];
  selectedSubtotal: number;
  selectedSavings: number;
  qualifiesFreeShipping: boolean;
  freeShippingRemaining: number;
  freeShippingProgressPercent: number;
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  updateCartItemVariant: (key: string, nextVariant: ProductVariant) => void;
  toggleSelectItem: (key: string) => void;
  toggleSelectAll: (selected: boolean) => void;
  removeFromCart: (key: string) => void;
  saveForLater: (key: string) => void;
  moveToCart: (saved: SavedCartItem) => void;
  removeSavedItem: (productId: string, variantId: string) => void;
  clearSelectedItems: () => void;
  user: DemoUser | null;
  orders: DemoOrder[];
  signInDemo: (email: string, name?: string) => Promise<DemoUser>;
  signOutDemo: () => Promise<void>;
  placeDemoOrder: (address: ShippingAddress, paymentMethod: PaymentMethodType) => Promise<DemoOrder>;
  currency: ShippingCurrencyOption;
  setCurrencyByCode: (code: string) => void;
  formatMoney: (cadAmount: number) => string;
  quickAddProduct: Product | null;
  openQuickAdd: (product: Product) => void;
  closeQuickAdd: () => void;
  accountModalOpen: boolean;
  accountModalMode: "signin" | "register";
  openAccountModal: (mode?: "signin" | "register") => void;
  closeAccountModal: () => void;
  toastMessage: string | null;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedItems, setSavedItems] = useState<SavedCartItem[]>([]);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [currency, setCurrency] = useState<ShippingCurrencyOption>(CURRENCY_OPTIONS[0]);
  const [quickAddProduct, setQuickAddProduct] = useState<Product | null>(null);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [accountModalMode, setAccountModalMode] = useState<"signin" | "register">("signin");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function hydrate() {
      const [loadedCart, loadedSaved, loadedUser, loadedOrders] = await Promise.all([
        cartApi.loadCart(),
        cartApi.loadSaved(),
        authApi.loadUser(),
        ordersApi.loadOrders(),
      ]);
      if (!mounted) return;
      setCart(loadedCart);
      setSavedItems(loadedSaved);
      setUser(loadedUser);
      setOrders(loadedOrders);
      setHydrated(true);
    }
    hydrate();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void cartApi.persistCart(cart);
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void cartApi.persistSaved(savedItems);
  }, [savedItems, hydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const syncCart = useCallback((updater: (prev: CartItem[]) => CartItem[]) => {
    setCart(updater);
  }, []);

  const syncSaved = useCallback((updater: (prev: SavedCartItem[]) => SavedCartItem[]) => {
    setSavedItems(updater);
  }, []);

  const addToCart = useCallback(
    (product: Product, variant: ProductVariant, quantity = 1) => {
      const safeQty = Math.max(1, Math.min(99, quantity));
      const key = `${product.id}::${variant.id}`;
      syncCart((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === key);
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: Math.min(99, item.quantity + safeQty), selected: true }
              : item
          );
        }
        const nextItem: CartItem = {
          key,
          productId: product.id,
          slug: product.slug,
          title: product.title,
          image: variant.image || product.image,
          price: variant.price,
          compareAtPrice: variant.compareAtPrice,
          guildName: product.guildName,
          variantId: variant.id,
          variantName: variant.name,
          quantity: safeQty,
          selected: true,
          inStock: variant.inStock,
        };
        return [...prev, nextItem];
      });
      setToastMessage(`Added ${safeQty} × ${variant.optionLabel} to cart`);
    },
    [syncCart]
  );

  const updateQuantity = useCallback(
    (key: string, quantity: number) => {
      if (quantity <= 0) {
        syncCart((prev) => prev.filter((item) => item.key !== key));
        return;
      }
      const clamped = Math.min(99, quantity);
      syncCart((prev) =>
        prev.map((item) => (item.key === key ? { ...item, quantity: clamped } : item))
      );
    },
    [syncCart]
  );

  const updateCartItemVariant = useCallback(
    (key: string, nextVariant: ProductVariant) => {
      syncCart((prev) => {
        const current = prev.find((item) => item.key === key);
        if (!current) return prev;
        const targetKey = `${current.productId}::${nextVariant.id}`;
        if (targetKey === key) return prev;
        const duplicate = prev.find((item) => item.key === targetKey);
        if (duplicate) {
          return prev
            .filter((item) => item.key !== key)
            .map((item) =>
              item.key === targetKey
                ? { ...item, quantity: Math.min(99, item.quantity + current.quantity) }
                : item
            );
        }
        return prev.map((item) =>
          item.key === key
            ? {
                ...item,
                key: targetKey,
                variantId: nextVariant.id,
                variantName: nextVariant.name,
                image: nextVariant.image || item.image,
                price: nextVariant.price,
                compareAtPrice: nextVariant.compareAtPrice,
              }
            : item
        );
      });
    },
    [syncCart]
  );

  const toggleSelectItem = useCallback(
    (key: string) => {
      syncCart((prev) =>
        prev.map((item) => (item.key === key ? { ...item, selected: !item.selected } : item))
      );
    },
    [syncCart]
  );

  const toggleSelectAll = useCallback(
    (selected: boolean) => {
      syncCart((prev) => prev.map((item) => ({ ...item, selected })));
    },
    [syncCart]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      syncCart((prev) => prev.filter((item) => item.key !== key));
    },
    [syncCart]
  );

  const saveForLater = useCallback(
    (key: string) => {
      const target = cart.find((item) => item.key === key);
      if (!target) return;
      syncCart((prev) => prev.filter((item) => item.key !== key));
      syncSaved((prev) => {
        const exists = prev.some(
          (s) => s.productId === target.productId && s.variantId === target.variantId
        );
        if (exists) return prev;
        return [
          {
            productId: target.productId,
            slug: target.slug,
            title: target.title,
            image: target.image,
            price: target.price,
            compareAtPrice: target.compareAtPrice,
            guildName: target.guildName,
            variantId: target.variantId,
            variantName: target.variantName,
          },
          ...prev,
        ];
      });
      setToastMessage("Saved item for later");
    },
    [cart, syncCart, syncSaved]
  );

  const moveToCart = useCallback(
    (saved: SavedCartItem) => {
      const key = `${saved.productId}::${saved.variantId}`;
      syncSaved((prev) =>
        prev.filter((s) => !(s.productId === saved.productId && s.variantId === saved.variantId))
      );
      syncCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
        }
        return [
          ...prev,
          {
            key,
            productId: saved.productId,
            slug: saved.slug,
            title: saved.title,
            image: saved.image,
            price: saved.price,
            compareAtPrice: saved.compareAtPrice,
            guildName: saved.guildName,
            variantId: saved.variantId,
            variantName: saved.variantName,
            quantity: 1,
            selected: true,
            inStock: true,
          },
        ];
      });
      setToastMessage("Moved back to cart");
    },
    [syncCart, syncSaved]
  );

  const removeSavedItem = useCallback(
    (productId: string, variantId: string) => {
      syncSaved((prev) =>
        prev.filter((s) => !(s.productId === productId && s.variantId === variantId))
      );
    },
    [syncSaved]
  );

  const clearSelectedItems = useCallback(() => {
    syncCart((prev) => prev.filter((item) => !item.selected));
  }, [syncCart]);

  const signInDemo = useCallback(async (email: string, name?: string) => {
    const loggedIn = await authApi.signInDemo(email, name);
    setUser(loggedIn);
    setToastMessage(`Signed in as ${loggedIn.name} (Demo)`);
    return loggedIn;
  }, []);

  const signOutDemo = useCallback(async () => {
    await authApi.signOut();
    setUser(null);
    setToastMessage("Signed out of demo account");
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const selectedItems = useMemo(() => cart.filter((item) => item.selected), [cart]);

  const selectedSubtotal = useMemo(
    () =>
      selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [selectedItems]
  );

  const selectedSavings = useMemo(
    () =>
      selectedItems.reduce((sum, item) => {
        if (!item.compareAtPrice || item.compareAtPrice <= item.price) return sum;
        return sum + (item.compareAtPrice - item.price) * item.quantity;
      }, 0),
    [selectedItems]
  );

  const qualifiesFreeShipping = selectedSubtotal >= STORE_CONFIG.freeShippingThreshold;
  const freeShippingRemaining = Math.max(
    0,
    STORE_CONFIG.freeShippingThreshold - selectedSubtotal
  );
  const freeShippingProgressPercent = Math.min(
    100,
    Math.round((selectedSubtotal / STORE_CONFIG.freeShippingThreshold) * 100)
  );

  const placeDemoOrder = useCallback(
    async (shippingAddress: ShippingAddress, paymentMethod: PaymentMethodType) => {
      const itemsToOrder = selectedItems.length > 0 ? selectedItems : cart;
      const subtotal = itemsToOrder.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const shippingFee =
        subtotal >= STORE_CONFIG.freeShippingThreshold || itemsToOrder.length === 0
          ? 0
          : STORE_CONFIG.standardShippingFee;
      const order = await ordersApi.createDemoOrder({
        items: itemsToOrder,
        subtotal,
        shippingFee,
        discount: selectedSavings,
        total: subtotal + shippingFee,
        paymentMethod,
        shippingAddress,
      });
      setOrders((prev) => [order, ...prev]);
      syncCart((prev) => prev.filter((item) => !itemsToOrder.some((o) => o.key === item.key)));
      return order;
    },
    [cart, selectedItems, selectedSavings, syncCart]
  );

  const setCurrencyByCode = useCallback((code: string) => {
    const match = CURRENCY_OPTIONS.find((c) => c.code === code);
    if (match) setCurrency(match);
  }, []);

  const formatMoney = useCallback(
    (cadAmount: number) => `${currency.symbol}${(cadAmount * currency.rate).toFixed(2)}`,
    [currency]
  );

  const openQuickAdd = useCallback((product: Product) => setQuickAddProduct(product), []);
  const closeQuickAdd = useCallback(() => setQuickAddProduct(null), []);
  const openAccountModal = useCallback((mode: "signin" | "register" = "signin") => {
    setAccountModalMode(mode);
    setAccountModalOpen(true);
  }, []);
  const closeAccountModal = useCallback(() => setAccountModalOpen(false), []);
  const dismissToast = useCallback(() => setToastMessage(null), []);

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      cart,
      savedItems,
      cartCount,
      selectedItems,
      selectedSubtotal,
      selectedSavings,
      qualifiesFreeShipping,
      freeShippingRemaining,
      freeShippingProgressPercent,
      addToCart,
      updateQuantity,
      updateCartItemVariant,
      toggleSelectItem,
      toggleSelectAll,
      removeFromCart,
      saveForLater,
      moveToCart,
      removeSavedItem,
      clearSelectedItems,
      user,
      orders,
      signInDemo,
      signOutDemo,
      placeDemoOrder,
      currency,
      setCurrencyByCode,
      formatMoney,
      quickAddProduct,
      openQuickAdd,
      closeQuickAdd,
      accountModalOpen,
      accountModalMode,
      openAccountModal,
      closeAccountModal,
      toastMessage,
      dismissToast,
    }),
    [
      hydrated,
      cart,
      savedItems,
      cartCount,
      selectedItems,
      selectedSubtotal,
      selectedSavings,
      qualifiesFreeShipping,
      freeShippingRemaining,
      freeShippingProgressPercent,
      addToCart,
      updateQuantity,
      updateCartItemVariant,
      toggleSelectItem,
      toggleSelectAll,
      removeFromCart,
      saveForLater,
      moveToCart,
      removeSavedItem,
      clearSelectedItems,
      user,
      orders,
      signInDemo,
      signOutDemo,
      placeDemoOrder,
      currency,
      setCurrencyByCode,
      formatMoney,
      quickAddProduct,
      openQuickAdd,
      closeQuickAdd,
      accountModalOpen,
      accountModalMode,
      openAccountModal,
      closeAccountModal,
      toastMessage,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
