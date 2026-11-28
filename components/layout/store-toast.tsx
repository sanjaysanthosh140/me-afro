"use client";

import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";

export function StoreToast() {
  const { toastMessage, dismissToast } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-16 md:bottom-6 right-3 md:right-6 z-50 max-w-sm bg-inverse-surface text-inverse-on-surface rounded-xl shadow-xl px-4 py-3 flex items-center gap-3 border border-outline/40"
    >
      <CheckCircle2 className="w-5 h-5 text-tertiary-fixed shrink-0" />
      <span className="text-[13px] font-medium flex-1">{toastMessage}</span>
      <Link
        href="/cart"
        onClick={dismissToast}
        className="text-[12px] font-bold text-secondary-fixed hover:underline shrink-0"
      >
        View Cart
      </Link>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="p-0.5 text-outline-variant hover:text-white cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
