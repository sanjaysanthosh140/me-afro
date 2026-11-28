export const STORE_CONFIG = {
  brandName: "Me-Afro",
  tagline: "Heritage Meets Contemporary Craft",
  logoPath: "/images/me-afro-logo.png",
  currencySymbol: "CA$",
  currencyCode: "CAD",
  locale: "en-CA",
  freeShippingThreshold: 25,
  standardShippingFee: 6.9,
  returnWindowDays: 30,
  guildRevenueSharePercent: 82,
  guildPartnerCount: "14,200+",
  verifiedCraftsCount: "48,000+",
  supportEmail: "hello@me-afro.example",
  flashSaleDefaultHours: 6,
} as const;

export type ShippingCurrencyOption = {
  code: string;
  label: string;
  symbol: string;
  rate: number;
};

export const CURRENCY_OPTIONS: ShippingCurrencyOption[] = [
  { code: "CAD", label: "CA$ / EN", symbol: "CA$", rate: 1 },
  { code: "USD", label: "US$ / EN", symbol: "US$", rate: 0.74 },
  { code: "GBP", label: "£ / EN", symbol: "£", rate: 0.58 },
  { code: "EUR", label: "€ / FR", symbol: "€", rate: 0.68 },
];
