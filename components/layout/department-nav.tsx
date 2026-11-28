"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Award, Flame, Lock, ShieldCheck, Star } from "lucide-react";

const DESKTOP_LINKS = [
  { label: "Best Sellers", href: "/search?collection=best-sellers", matchKey: "best-sellers", icon: Flame },
  { label: "5-Star Rated", href: "/search?collection=five-star-rated", matchKey: "five-star-rated", icon: Star },
  { label: "New Arrivals", href: "/search?collection=new-arrivals", matchKey: "new-arrivals" },
  { label: "Artisanal Crafts", href: "/category/artisanal-crafts", matchKey: "/category/artisanal-crafts" },
  { label: "Fashion & Beauty", href: "/category/womens-clothing", matchKey: "/category/womens-clothing" },
];

export function DepartmentNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const collection = searchParams.get("collection");

  return (
    <div className="hidden md:block bg-surface-container-lowest border-b border-outline-variant/40 px-4 lg:px-10 py-1.5">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
        <nav aria-label="Primary collections" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {DESKTOP_LINKS.map((item) => {
            const isActive =
              collection === item.matchKey || pathname.startsWith(item.matchKey);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[13px] transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-primary-container text-on-primary font-semibold"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-medium"
                }`}
              >
                {item.icon && <item.icon className="w-3.5 h-3.5 text-secondary" />}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-5 text-tertiary text-[12px] font-medium shrink-0">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" />
            <span>100% Authentic Heritage</span>
          </div>
          <div className="flex items-center gap-1">
            <Lock className="w-4 h-4" />
            <span>Bank-Grade Checkout</span>
          </div>
          <div className="flex items-center gap-1">
            <Award className="w-4 h-4" />
            <span>Direct Artisan Impact</span>
          </div>
        </div>
      </div>
    </div>
  );
}
