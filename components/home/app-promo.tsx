"use client";

import { useState } from "react";
import { CheckCircle2, QrCode, Smartphone } from "lucide-react";

export function AppPromo() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
  };

  return (
    <section id="app-promo" className="px-3 md:px-4 lg:px-10 pb-8 md:pb-10">
      <div className="max-w-[1440px] mx-auto rounded-2xl bg-on-primary-fixed text-surface-bright p-5 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-secondary-fixed">
            <Smartphone className="w-4 h-4" />
            <span>Me-Afro Mobile Experience</span>
          </div>
          <h2 className="font-display text-[22px] sm:text-[26px] font-bold text-white">
            Get early access to small-batch guild drops
          </h2>
          <p className="text-[13px] text-primary-fixed/85 leading-relaxed">
            Follow favorite workshops, track diaspora shipments, and unlock seasonal textile
            drops from your pocket.
          </p>

          <form onSubmit={handleSubmit} className="pt-2 flex flex-col sm:flex-row gap-2 max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSent(false);
              }}
              placeholder="Enter email for demo invite link..."
              className="flex-1 px-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface text-[13px] focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary font-display font-bold text-[13px] cursor-pointer shrink-0 transition-colors"
            >
              Get App Link
            </button>
          </form>

          {sent && (
            <p className="text-[12px] text-tertiary-fixed inline-flex items-center gap-1.5 pt-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Demo preview noted — mobile shopping is active right here in your browser!</span>
            </p>
          )}
        </div>

        <div className="flex items-center gap-4 bg-white/10 rounded-xl p-4 border border-white/15 shrink-0">
          <div className="w-16 h-16 rounded-lg bg-surface-container-lowest text-on-primary-fixed flex items-center justify-center">
            <QrCode className="w-11 h-11" />
          </div>
          <div className="text-[12px] space-y-1">
            <p className="font-display font-bold text-white">iOS &amp; Android</p>
            <p className="text-primary-fixed/80 text-[11px]">
              Instant mobile web &amp; PWA ready
            </p>
            <div className="flex gap-1.5 pt-1">
              <span className="px-2 py-0.5 rounded bg-black/40 text-[10px] font-semibold">
                App Store
              </span>
              <span className="px-2 py-0.5 rounded bg-black/40 text-[10px] font-semibold">
                Google Play
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
