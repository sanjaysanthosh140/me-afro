import type { DemoOrder, DemoUser } from "@/types/store";

const USER_STORAGE_KEY = "me-afro.demo-user.v1";
const ORDERS_STORAGE_KEY = "me-afro.demo-orders.v1";

/**
 * Demo Authentication & Order Service Adapter.
 * Uses local persistence and clearly marks demo accounts/orders.
 */
export const authApi = {
  async loadUser(): Promise<DemoUser | null> {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(USER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as DemoUser) : null;
    } catch {
      return null;
    }
  },

  async signInDemo(email: string, name?: string): Promise<DemoUser> {
    const cleanEmail = email.trim().toLowerCase();
    const displayName =
      name?.trim() ||
      cleanEmail
        .split("@")[0]
        .replace(/[._-]+/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()) ||
      "Me-Afro Shopper";
    const initials = displayName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");

    const user: DemoUser = {
      id: `demo-${Date.now()}`,
      name: displayName,
      email: cleanEmail,
      initials: initials || "MA",
      isDemo: true,
    };

    if (typeof window !== "undefined") {
      window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    }
    return user;
  },

  async signOut(): Promise<void> {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(USER_STORAGE_KEY);
    }
  },
};

export const ordersApi = {
  async loadOrders(): Promise<DemoOrder[]> {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  async createDemoOrder(
    order: Omit<DemoOrder, "id" | "createdAt" | "status">
  ): Promise<DemoOrder> {
    const created: DemoOrder = {
      ...order,
      id: `MA-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: "Confirmed (Demo)",
    };
    const existing = await ordersApi.loadOrders();
    const next = [created, ...existing];
    if (typeof window !== "undefined") {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
    }
    return created;
  },
};
