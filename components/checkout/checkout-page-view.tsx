"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { Breadcrumbs } from "@/components/catalog/breadcrumbs";
import { ShippingAddressForm } from "@/components/checkout/shipping-address-form";
import { PaymentMethod } from "@/components/checkout/payment-method";
import { CheckoutSummary } from "@/components/checkout/checkout-summary";
import { useStore } from "@/components/providers/store-provider";
import type { DemoOrder, PaymentMethodType, ShippingAddress } from "@/types/store";

export function CheckoutPageView() {
  const { cart, hydrated, user, placeDemoOrder, formatMoney } = useStore();

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: user?.name ?? "",
    email: user?.email ?? "",
    phone: "",
    addressLine1: "",
    city: "",
    province: "",
    postalCode: "",
    country: "Canada",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingAddress, string>>>({});
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>("online_demo");
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  const validate = () => {
    const nextErrors: Partial<Record<keyof ShippingAddress, string>> = {};
    if (!address.fullName.trim()) nextErrors.fullName = "Full name is required";
    if (!address.email.trim() || !address.email.includes("@"))
      nextErrors.email = "Valid email is required";
    if (!address.phone.trim()) nextErrors.phone = "Phone number is required";
    if (!address.addressLine1.trim()) nextErrors.addressLine1 = "Street address is required";
    if (!address.city.trim()) nextErrors.city = "City is required";
    if (!address.postalCode.trim()) nextErrors.postalCode = "Postal code is required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validate()) return;
    setSubmitting(true);
    const created = await placeDemoOrder(address, paymentMethod);
    setConfirmedOrder(created);
    setSubmitting(false);
  };

  return (
    <div className="w-full pb-12">
      <div className="bg-surface-container-lowest border-b border-outline-variant/40 px-3 md:px-4 lg:px-10 py-3">
        <div className="max-w-[1440px] mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Cart", href: "/cart" },
              { label: "Demo Checkout" },
            ]}
          />
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-3 md:px-4 lg:px-10 py-6">
        {confirmedOrder ? (
          <div className="max-w-2xl mx-auto bg-surface-container-lowest rounded-2xl p-6 sm:p-8 border border-outline-variant/60 shadow-sm space-y-5 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-tertiary-fixed/70 text-tertiary flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold uppercase">
                Demo Order Confirmed
              </span>
              <h1 className="font-display text-[24px] font-bold text-on-surface mt-2">
                Thank you, {confirmedOrder.shippingAddress.fullName}!
              </h1>
              <p className="text-[13px] text-on-surface-variant mt-1">
                Order Reference: <strong className="text-on-surface">{confirmedOrder.id}</strong> •{" "}
                {confirmedOrder.paymentMethod === "cod_demo"
                  ? "Cash on Delivery (Demo)"
                  : "Online Payment Preview (Demo)"}
              </p>
            </div>

            <div className="text-left bg-surface-container-low rounded-xl p-4 text-[13px] space-y-2 border border-outline-variant/40">
              <div className="flex justify-between font-bold text-on-surface">
                <span>Items Purchased ({confirmedOrder.items.length})</span>
                <span className="text-primary">{formatMoney(confirmedOrder.total)}</span>
              </div>
              <p className="text-on-surface-variant text-[12px]">
                Shipping to: {confirmedOrder.shippingAddress.addressLine1},{" "}
                {confirmedOrder.shippingAddress.city}{" "}
                {confirmedOrder.shippingAddress.postalCode},{" "}
                {confirmedOrder.shippingAddress.country}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/"
                className="px-6 py-2.5 rounded-full bg-secondary-container text-on-secondary-container font-display font-bold text-[14px]"
              >
                Continue Shopping
              </Link>
              <Link
                href="/cart"
                className="px-6 py-2.5 rounded-full border border-outline-variant text-on-surface font-semibold text-[14px]"
              >
                View Cart
              </Link>
            </div>
          </div>
        ) : !hydrated ? (
          <div className="p-8 text-center text-[14px] text-on-surface-variant">
            Loading checkout...
          </div>
        ) : cart.length === 0 ? (
          <div className="max-w-lg mx-auto bg-surface-container-lowest rounded-2xl p-8 text-center border border-outline-variant/50 space-y-4">
            <ShoppingBag className="w-10 h-10 text-primary mx-auto" />
            <h1 className="font-display text-[20px] font-bold text-on-surface">
              No items in cart for checkout
            </h1>
            <Link
              href="/"
              className="inline-block px-6 py-2.5 rounded-full bg-secondary-container text-on-secondary-container font-bold text-[14px]"
            >
              Return to Storefront
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            <h1 className="font-display text-[22px] sm:text-[26px] font-bold text-on-surface">
              Checkout (Demo Preview)
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-5">
                <ShippingAddressForm
                  address={address}
                  errors={errors}
                  onChange={setAddress}
                />
                <PaymentMethod selected={paymentMethod} onSelect={setPaymentMethod} />
              </div>

              <div className="lg:col-span-4">
                <CheckoutSummary onPlaceOrder={handlePlaceOrder} submitting={submitting} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
