import Link from "next/link";
import { ArrowRight, Globe, Handshake, ShieldCheck } from "lucide-react";
import { STORE_CONFIG } from "@/lib/config/store";

export function MissionAssurance() {
  return (
    <section id="mission-assurance" className="px-3 md:px-4 lg:px-10 py-6 md:py-9">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
              Transparent Collective Commerce
            </span>
            <h2 className="font-display text-[22px] sm:text-[26px] font-bold text-on-surface mt-0.5">
              Direct-to-Consumer, Diaspora-to-Guild
            </h2>
          </div>
          <Link
            href="/category/artisanal-crafts"
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:text-secondary"
          >
            <span>Explore Artisan Guilds</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/50 shadow-xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-tertiary-fixed/60 text-tertiary flex items-center justify-center">
              <Handshake className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[17px] font-bold text-on-surface">
              {STORE_CONFIG.guildRevenueSharePercent}% Revenue to Creators
            </h3>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              By shipping directly from cooperative workshops in Kenya, Ghana, Nigeria, Morocco,
              and Rwanda, middlemen markups go straight to fair guild wages.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/50 shadow-xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-secondary-fixed/70 text-secondary flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[17px] font-bold text-on-surface">
              Authentic Heritage Materials
            </h3>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              Fallen baobab wood, cassava-resist Adire indigo, Kisii soapstone, and unrefined cold-pressed
              shea butter — sustainably harvested in small craft lots.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/50 shadow-xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-primary-fixed/70 text-primary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[17px] font-bold text-on-surface">
              Protected Worldwide Delivery
            </h3>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              Free shipping from {STORE_CONFIG.currencySymbol}
              {STORE_CONFIG.freeShippingThreshold}, zero-plastic protective crating, and our{" "}
              {STORE_CONFIG.returnWindowDays}-day buyer protection guarantee.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
