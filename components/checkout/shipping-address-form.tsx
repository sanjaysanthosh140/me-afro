"use client";

import type { ShippingAddress } from "@/types/store";

interface ShippingAddressFormProps {
  address: ShippingAddress;
  errors: Partial<Record<keyof ShippingAddress, string>>;
  onChange: (next: ShippingAddress) => void;
}

export function ShippingAddressForm({
  address,
  errors,
  onChange,
}: ShippingAddressFormProps) {
  const updateField = (key: keyof ShippingAddress, value: string) => {
    onChange({ ...address, [key]: value });
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/60 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-bold text-[18px] text-on-surface">
          Shipping Address
        </h2>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
          Local Demo Form
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[12px] font-semibold text-on-surface mb-1">
            Full Name *
          </label>
          <input
            type="text"
            value={address.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="Kofi Mensah"
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-[13px] focus:outline-none focus:border-primary"
          />
          {errors.fullName && (
            <p className="text-[11px] text-error mt-1">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-on-surface mb-1">
            Email Address *
          </label>
          <input
            type="email"
            value={address.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="kofi@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-[13px] focus:outline-none focus:border-primary"
          />
          {errors.email && <p className="text-[11px] text-error mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-on-surface mb-1">
            Phone Number *
          </label>
          <input
            type="tel"
            value={address.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+1 (416) 555-0148"
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-[13px] focus:outline-none focus:border-primary"
          />
          {errors.phone && <p className="text-[11px] text-error mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-on-surface mb-1">
            Country
          </label>
          <select
            value={address.country}
            onChange={(e) => updateField("country", e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-[13px] focus:outline-none focus:border-primary"
          >
            <option value="Canada">Canada</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Ghana">Ghana</option>
            <option value="Kenya">Kenya</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[12px] font-semibold text-on-surface mb-1">
            Street Address *
          </label>
          <input
            type="text"
            value={address.addressLine1}
            onChange={(e) => updateField("addressLine1", e.target.value)}
            placeholder="245 Ossington Ave, Suite 4B"
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-[13px] focus:outline-none focus:border-primary"
          />
          {errors.addressLine1 && (
            <p className="text-[11px] text-error mt-1">{errors.addressLine1}</p>
          )}
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-on-surface mb-1">
            City *
          </label>
          <input
            type="text"
            value={address.city}
            onChange={(e) => updateField("city", e.target.value)}
            placeholder="Toronto"
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-[13px] focus:outline-none focus:border-primary"
          />
          {errors.city && <p className="text-[11px] text-error mt-1">{errors.city}</p>}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[12px] font-semibold text-on-surface mb-1">
              Province / State
            </label>
            <input
              type="text"
              value={address.province}
              onChange={(e) => updateField("province", e.target.value)}
              placeholder="ON"
              className="w-full px-3 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-[13px] focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-on-surface mb-1">
              Postal Code *
            </label>
            <input
              type="text"
              value={address.postalCode}
              onChange={(e) => updateField("postalCode", e.target.value)}
              placeholder="M6J 3A1"
              className="w-full px-3 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-[13px] focus:outline-none focus:border-primary"
            />
            {errors.postalCode && (
              <p className="text-[11px] text-error mt-1">{errors.postalCode}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
