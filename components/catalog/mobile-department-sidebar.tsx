import Link from "next/link";
import { DEPARTMENTS } from "@/data/categories";

export function MobileDepartmentSidebar({ activeSlug }: { activeSlug: string }) {
  return (
    <nav
      aria-label="Departments"
      className="sticky top-[56px] h-[calc(100dvh-56px)] overflow-y-auto overscroll-contain border-r border-outline-variant/40 bg-surface-container-low"
    >
      <Link
        href="/search?collection=best-sellers"
        className="flex min-h-12 items-center border-l-[3px] border-transparent px-2 py-2 text-[12px] leading-[1.25] text-on-surface-variant hover:bg-surface-container"
      >
        Featured
      </Link>
      {DEPARTMENTS.map((department) => {
        const active = department.slug === activeSlug;
        return (
          <Link
            key={department.slug}
            href={`/category/${department.slug}`}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-12 items-center border-l-[3px] px-2 py-2 text-[12px] leading-[1.25] transition-colors ${
              active
                ? "border-secondary-container bg-surface-container-lowest font-semibold text-primary"
                : "border-transparent text-on-surface-variant hover:bg-surface-container"
            }`}
          >
            {department.name}
          </Link>
        );
      })}
    </nav>
  );
}
