import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  countBadge,
}: {
  items: BreadcrumbItem[];
  countBadge?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1.5 text-[12px] text-on-surface-variant"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-outline-variant shrink-0" />}
            {item.href && !isLast ? (
              <Link href={item.href} className="hover:text-primary transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-on-surface">{item.label}</span>
            )}
          </span>
        );
      })}
      {countBadge && (
        <span className="ml-1.5 px-2 py-0.5 rounded bg-surface-container-high text-[10px] font-semibold text-on-surface-variant">
          {countBadge}
        </span>
      )}
    </nav>
  );
}
