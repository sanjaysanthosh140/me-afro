import { Award, Lock, RotateCcw, ShieldCheck, Users } from "lucide-react";
import { STORE_CONFIG } from "@/lib/config/store";

export function TrustBanner() {
  return (
    <section id="trust-banner" aria-label="Me-Afro Marketplace Guarantees">
      {/* Slim Green Trust Banner matching Stitch Home */}
      <div className="bg-tertiary-container text-on-tertiary px-3 md:px-6 lg:px-10 py-2">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="w-4 h-4 text-tertiary-fixed shrink-0" />
            <span>Why choose {STORE_CONFIG.brandName}?</span>
            <span className="hidden sm:inline text-tertiary-fixed/90 font-normal">
              {STORE_CONFIG.tagline}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:gap-5 text-[11px] sm:text-[12px]">
            <span className="inline-flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-tertiary-fixed" />
              Bank-grade checkout
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-tertiary-fixed" />
              {STORE_CONFIG.guildRevenueSharePercent}% Revenue to Guilds
            </span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <RotateCcw className="w-3.5 h-3.5 text-tertiary-fixed" />
              {STORE_CONFIG.returnWindowDays}-Day Returns
            </span>
          </div>
        </div>
      </div>

      {/* Slim Ethical Craftsmanship Reminder */}
      <div className="hidden sm:block bg-surface-container-low border-b border-outline-variant/40 px-4 lg:px-10 py-1.5 text-[12px] text-on-surface-variant">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>
              Safety &amp; provenance notice: Every handcrafted lot is verified directly with partner
              African artisan collectives.
            </span>
          </div>
          <span className="text-[11px] font-semibold text-primary shrink-0">
            Free Shipping {STORE_CONFIG.currencySymbol}
            {STORE_CONFIG.freeShippingThreshold}+
          </span>
        </div>
      </div>
    </section>
  );
}
