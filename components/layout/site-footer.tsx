import Link from "next/link";
import { ChevronDown, Shield } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";

const FOOTER_COLUMNS = [
  {
    title: "Company Info",
    links: [
      { label: "About Me-Afro", href: "/#mission-assurance" },
      { label: "Artisan Partner Program", href: "/#mission-assurance" },
      { label: "Direct Trade Standards", href: "/#trust-banner" },
      { label: "Best Sellers", href: "/search?collection=best-sellers" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "30-Day Return Policy", href: "/cart" },
      { label: "Shipping Info (CA$25+ Free)", href: "/cart" },
      { label: "Order Tracking (Demo)", href: "/checkout" },
      { label: "Buyer Protection Guarantee", href: "/#trust-banner" },
    ],
  },
  {
    title: "Help & Support",
    links: [
      { label: "Explore Crafts", href: "/search" },
      { label: "Demo Checkout Options", href: "/checkout" },
      { label: "Home & Kitchen Guilds", href: "/category/home-kitchen" },
      { label: "Women's Clothing", href: "/category/womens-clothing" },
    ],
  },
];

const PAYMENT_CHIPS = ["VISA", "MASTERCARD", "AMEX", "APPLE PAY", "PAYPAL", "KLARNA"];

export function SiteFooter() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/60 pt-10 pb-20 md:pb-8 px-4 lg:px-10 text-on-surface">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8 mb-8">
          {/* Brand Column */}
          <div>
            <div className="mb-3">
              <BrandLogo variant="footer" />
            </div>
            <p className="text-[12px] leading-relaxed text-on-surface-variant mb-4">
              The premier global marketplace directly connecting 14,200+ African craftspeople,
              weavers, and independent guilds to the world.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-primary">
              <Link
                href="/category/artisanal-crafts"
                className="px-2.5 py-1 rounded-full bg-surface-container-lowest border border-outline-variant/50 hover:border-primary transition-colors"
              >
                Guild Journal
              </Link>
              <Link
                href="/#app-promo"
                className="px-2.5 py-1 rounded-full bg-surface-container-lowest border border-outline-variant/50 hover:border-primary transition-colors"
              >
                Mobile App
              </Link>
            </div>
          </div>

          {/* Desktop columns + Mobile collapsible accordions */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="hidden md:block font-display text-[14px] font-semibold text-on-surface mb-3">
                {col.title}
              </h4>
              <ul className="hidden md:block space-y-1.5 text-[12px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-on-surface-variant hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <details className="md:hidden group border-b border-outline-variant/40 py-2">
                <summary className="flex items-center justify-between text-[13px] font-semibold text-on-surface list-none cursor-pointer">
                  <span>{col.title}</span>
                  <ChevronDown className="w-4 h-4 text-on-surface-variant transition-transform group-open:rotate-180" />
                </summary>
                <ul className="mt-2 space-y-2 pb-2 text-[12px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-on-surface-variant hover:text-primary block py-0.5"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          ))}

          {/* Payment Security Badges */}
          <div>
            <h4 className="font-display text-[14px] font-semibold text-on-surface mb-2">
              Safe &amp; Secure Payment
            </h4>
            <p className="text-[12px] text-on-surface-variant mb-3">
              Encrypted multi-currency checkouts (demo storefront preview).
            </p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {PAYMENT_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="px-2 py-1 bg-surface-container-lowest rounded text-[10px] font-bold text-on-surface border border-outline-variant/40"
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-tertiary text-[12px] font-medium">
              <Shield className="w-4 h-4 shrink-0" />
              <span>256-Bit SSL Encrypted</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-5 border-t border-outline-variant/70 flex flex-col md:flex-row items-center justify-between gap-3 text-on-surface-variant text-[12px]">
          <div>
            © 2026 Me-Afro Marketplace. Direct artisan trade empowered. Demo storefront.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/#trust-banner" className="hover:text-primary transition-colors">
              Privacy Notice
            </Link>
            <Link href="/#trust-banner" className="hover:text-primary transition-colors">
              Terms of Use
            </Link>
            <Link href="/#mission-assurance" className="hover:text-primary transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
