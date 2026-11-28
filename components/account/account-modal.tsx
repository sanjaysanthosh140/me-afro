"use client";

import { useEffect, useState } from "react";
import { Lock, PackageCheck, RotateCcw, ShieldCheck, Truck, X } from "lucide-react";
import { STORE_CONFIG } from "@/lib/config/store";
import { useStore } from "@/components/providers/store-provider";

export function AccountModal() {
  const { accountModalOpen, accountModalMode, closeAccountModal } = useStore();
  if (!accountModalOpen) return null;
  return (
    <AccountModalContent
      key={accountModalMode}
      initialMode={accountModalMode}
      onClose={closeAccountModal}
    />
  );
}

function AccountModalContent({
  initialMode,
  onClose,
}: {
  initialMode: "signin" | "register";
  onClose: () => void;
}) {
  const { user, orders, signInDemo, signOutDemo, formatMoney } = useStore();

  const [mode, setMode] = useState<"signin" | "register">(initialMode);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const closeAccountModal = onClose;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    setError(null);
    await signInDemo(email, mode === "register" ? name : undefined);
    setSubmitting(false);
    closeAccountModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Account Sign In"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={closeAccountModal}
      />

      <div className="relative w-full md:max-w-[440px] bg-surface-container-lowest rounded-t-2xl md:rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <span className="px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold uppercase tracking-wider">
            Demo Account
          </span>
          <button
            type="button"
            onClick={closeAccountModal}
            aria-label="Close account modal"
            className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pb-6 overflow-y-auto pb-safe">
          {user ? (
            <div className="space-y-5">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surface-container-low">
                <div className="w-11 h-11 rounded-full bg-primary text-on-primary font-bold flex items-center justify-center text-sm shrink-0">
                  {user.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display font-bold text-on-surface truncate">{user.name}</p>
                  <p className="text-[12px] text-on-surface-variant truncate">{user.email}</p>
                </div>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed">
                  Signed In (Demo)
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-[15px] text-on-surface mb-2 flex items-center gap-1.5">
                  <PackageCheck className="w-4 h-4 text-primary" />
                  <span>Recent Demo Orders ({orders.length})</span>
                </h3>
                {orders.length === 0 ? (
                  <p className="text-[13px] text-on-surface-variant bg-surface-container-low rounded-xl p-4">
                    No demo orders placed yet. Your guest cart items remain saved and ready for checkout.
                  </p>
                ) : (
                  <div className="space-y-2.5 max-h-52 overflow-y-auto">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="p-3 rounded-xl border border-outline-variant/50 text-[12px] space-y-1"
                      >
                        <div className="flex items-center justify-between font-bold text-on-surface">
                          <span>{ord.id}</span>
                          <span className="text-tertiary">{formatMoney(ord.total)}</span>
                        </div>
                        <p className="text-on-surface-variant">
                          {ord.items.length} item(s) • {ord.status}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => void signOutDemo()}
                className="w-full py-2.5 rounded-full border border-outline-variant text-on-surface font-semibold text-[13px] hover:bg-surface-container cursor-pointer"
              >
                Sign out (Demo)
              </button>
            </div>
          ) : (
            <div>
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center gap-2 mb-1">
                  <img
                    src={STORE_CONFIG.logoPath}
                    alt="Me-Afro"
                    className="w-7 h-7 object-contain"
                  />
                  <span className="font-display font-bold text-[20px] text-primary">
                    {mode === "signin" ? "Sign in" : "Create account"}
                  </span>
                </div>
                <p className="text-[12px] text-tertiary font-medium inline-flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" />
                  <span>All session data stays local in demo mode. Guest cart is preserved.</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5 py-3 px-2 rounded-xl bg-surface-container-low text-center">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-tertiary-fixed/60 text-tertiary flex items-center justify-center">
                    <Truck className="w-4 h-4" />
                  </div>
                  <span className="text-[12px] font-bold text-on-surface">Free shipping</span>
                  <span className="text-[11px] text-on-surface-variant">
                    Min {formatMoney(STORE_CONFIG.freeShippingThreshold)} order
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-secondary-fixed/70 text-secondary flex items-center justify-center">
                    <RotateCcw className="w-4 h-4" />
                  </div>
                  <span className="text-[12px] font-bold text-on-surface">Free returns</span>
                  <span className="text-[11px] text-on-surface-variant">
                    Up to {STORE_CONFIG.returnWindowDays} days
                  </span>
                </div>
              </div>

              <div className="flex rounded-lg bg-surface-container p-1 mb-4 text-[13px] font-semibold">
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className={`flex-1 py-1.5 rounded-md cursor-pointer transition-colors ${
                    mode === "signin"
                      ? "bg-surface-container-lowest text-primary shadow-xs"
                      : "text-on-surface-variant"
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className={`flex-1 py-1.5 rounded-md cursor-pointer transition-colors ${
                    mode === "register"
                      ? "bg-surface-container-lowest text-primary shadow-xs"
                      : "text-on-surface-variant"
                  }`}
                >
                  Create account
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                {mode === "register" && (
                  <div>
                    <label className="block text-[12px] font-semibold text-on-surface mb-1">
                      Full name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Amara Mensah"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-[14px] focus:outline-none focus:border-primary"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-[12px] font-semibold text-on-surface mb-1">
                    Email address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="shopper@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-[14px] focus:outline-none focus:border-primary"
                  />
                </div>

                {error && <p className="text-[12px] text-error font-medium">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary font-display font-bold text-[15px] transition-colors cursor-pointer"
                >
                  {submitting
                    ? "Signing in..."
                    : mode === "signin"
                      ? "Continue (Demo)"
                      : "Create Demo Account"}
                </button>
              </form>

              <div className="my-4 flex items-center gap-3 text-[11px] text-outline">
                <div className="flex-1 h-px bg-outline-variant/60" />
                <span>OR QUICK DEMO ACCESS</span>
                <div className="flex-1 h-px bg-outline-variant/60" />
              </div>

              <button
                type="button"
                onClick={async () => {
                  await signInDemo("kofi.artisan@me-afro.example", "Kofi Mensah");
                  closeAccountModal();
                }}
                className="w-full py-2.5 px-4 rounded-full border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low text-[13px] font-semibold text-on-surface flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-tertiary" />
                <span>Continue with Sample Demo Profile</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
