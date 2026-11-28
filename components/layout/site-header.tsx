"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useRef, useState } from "react";
import {
  ChevronDown,
  Headphones,
  LayoutGrid,
  Menu,
  Search,
  ShoppingCart,
  User,
} from "lucide-react";
import { DEPARTMENTS } from "@/data/categories";
import { useStore } from "@/components/providers/store-provider";
import { BrandLogo } from "@/components/layout/brand-logo";
import { CategoryMenu } from "@/components/layout/category-menu";
import { DepartmentNav } from "@/components/layout/department-nav";
import { UtilityBar } from "@/components/layout/utility-bar";

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, hydrated, user, openAccountModal } = useStore();

  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchDepartment, setSearchDepartment] = useState("all");
  const categoriesTriggerRef = useRef<HTMLButtonElement>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (searchDepartment !== "all") params.set("dept", searchDepartment);
    const qs = params.toString();
    router.push(qs ? `/search?${qs}` : "/search");
    setCategoryMenuOpen(false);
  };

  const activeMobileDept = DEPARTMENTS.find((d) =>
    pathname.startsWith(`/category/${d.slug}`)
  )?.slug;

  return (
    <header className="sticky top-0 left-0 w-full z-40 shadow-[0_2px_10px_rgba(112,65,32,0.08)] bg-primary-container">
      <UtilityBar />

      {/* Main Terracotta Header Row */}
      <div className="bg-primary-container text-on-primary px-3 md:px-4 lg:px-10 py-2 md:py-2.5">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 md:gap-4">
          {/* Brand Logo + Desktop Categories Trigger */}
          <div className="flex items-center gap-2 lg:gap-3 shrink-0">
            <div className="hidden sm:block">
              <BrandLogo onClick={() => setCategoryMenuOpen(false)} />
            </div>
            <div className="sm:hidden">
              <BrandLogo compact onClick={() => setCategoryMenuOpen(false)} />
            </div>

            <button
              ref={categoriesTriggerRef}
              type="button"
              onClick={() => setCategoryMenuOpen((v) => !v)}
              aria-expanded={categoryMenuOpen}
              aria-haspopup="dialog"
              className="hidden md:inline-flex items-center gap-1.5 bg-primary hover:bg-on-primary-fixed-variant text-on-primary px-3 py-2 rounded-lg text-[14px] font-medium transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              <span>Categories</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${categoryMenuOpen ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {/* Wide Search Bar with Department Selector */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="flex-1 min-w-0 max-w-[680px]"
          >
            <div className="flex items-center bg-surface-container-lowest rounded-full md:rounded-lg p-0.5 md:p-1 shadow-inner">
              <select
                aria-label="Search department"
                value={searchDepartment}
                onChange={(e) => setSearchDepartment(e.target.value)}
                className="hidden lg:block bg-transparent text-on-surface-variant text-[12px] font-medium px-2.5 py-1.5 rounded focus:outline-none cursor-pointer max-w-[165px]"
              >
                <option value="all">All Departments</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept.slug} value={dept.slug}>
                    {dept.name}
                  </option>
                ))}
              </select>
              <div className="hidden lg:block h-5 w-px bg-outline-variant mx-1" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crafts, baobab bowls, Adire silk..."
                className="w-full min-w-0 bg-transparent px-2.5 md:px-3 py-1.5 text-[13px] md:text-[14px] text-on-surface placeholder:text-outline focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search catalog"
                className="bg-secondary-container hover:bg-secondary text-on-secondary px-2.5 md:px-4 py-1.5 rounded-full md:rounded-md flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </form>

          {/* Actions: Support, Orders & Account, Cart */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3 shrink-0">
            <Link
              href="/#mission-assurance"
              className="hidden xl:flex flex-col text-left px-2 py-1 rounded-lg hover:bg-primary/50 transition-colors"
            >
              <span className="text-[10px] leading-3 text-on-primary-container font-medium">
                24/7 Help
              </span>
              <span className="text-[12px] font-semibold text-on-primary inline-flex items-center gap-1">
                <Headphones className="w-3.5 h-3.5" />
                Support
              </span>
            </Link>

            {/* Mobile Categories Trigger */}
            <button
              type="button"
              onClick={() => setCategoryMenuOpen(true)}
              aria-label="Open categories directory"
              className="md:hidden p-1.5 rounded-lg hover:bg-primary/60 text-on-primary"
            >
              <LayoutGrid className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => openAccountModal("signin")}
              aria-label="Orders & Account"
              className="flex items-center gap-1.5 text-left p-1.5 md:px-2 md:py-1 rounded-lg hover:bg-primary/60 transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-[11px]">
                {hydrated && user ? user.initials : <User className="w-4 h-4" />}
              </div>
              <div className="hidden lg:flex flex-col">
                <span className="text-[10px] leading-3 text-on-primary-container">
                  {hydrated && user ? `Hi, ${user.name.split(" ")[0]}` : "Hello, Sign in"}
                </span>
                <span className="text-[12px] font-semibold text-on-primary">
                  Orders &amp; Account
                </span>
              </div>
            </button>

            <Link
              href="/cart"
              aria-label="Shopping cart"
              className="flex items-center gap-1.5 bg-primary hover:bg-on-primary-fixed-variant p-1.5 md:px-3 md:py-1.5 rounded-lg transition-colors relative"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 md:w-5 md:h-5 text-on-primary" />
                <span
                  data-testid="cart-badge-count"
                  className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs"
                >
                  {hydrated ? cartCount : 0}
                </span>
              </div>
              <span className="hidden sm:inline text-[13px] font-semibold text-on-primary">
                Cart
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Secondary Collection & Trust Row */}
      <Suspense fallback={<div className="hidden md:block h-9 bg-surface-container-lowest border-b border-outline-variant/40" />}>
        <DepartmentNav />
      </Suspense>

      {/* Mobile Swipeable Department Tabs (matches mobile reference) */}
      <div className="md:hidden bg-surface-container-lowest border-b border-outline-variant/40 px-2">
        <nav
          aria-label="Mobile departments"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar"
        >
          <Link
            href="/"
            className={`px-3 py-2 text-[13px] whitespace-nowrap border-b-2 transition-colors ${
              pathname === "/"
                ? "border-primary font-bold text-primary"
                : "border-transparent text-on-surface-variant font-medium"
            }`}
          >
            All
          </Link>
          {DEPARTMENTS.map((dept) => {
            const isActive = activeMobileDept === dept.slug;
            return (
              <Link
                key={dept.slug}
                href={`/category/${dept.slug}`}
                className={`px-3 py-2 text-[13px] whitespace-nowrap border-b-2 transition-colors ${
                  isActive
                    ? "border-primary font-bold text-primary"
                    : "border-transparent text-on-surface-variant font-medium"
                }`}
              >
                {dept.shortName}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Two-panel Desktop / Touch Mobile Categories Menu Overlay */}
      <CategoryMenu
        open={categoryMenuOpen}
        onClose={() => setCategoryMenuOpen(false)}
        restoreFocusTo={categoriesTriggerRef}
      />
    </header>
  );
}
