import Link from "next/link";
import { STORE_CONFIG } from "@/lib/config/store";

interface BrandLogoProps {
  variant?: "header" | "footer" | "modal";
  compact?: boolean;
  onClick?: () => void;
}

export function BrandLogo({ variant = "header", compact = false, onClick }: BrandLogoProps) {
  const isHeader = variant === "header";
  return (
    <Link
      href="/"
      onClick={onClick}
      className="inline-flex items-center shrink-0 group rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container transition-opacity hover:opacity-80"
      aria-label={`${STORE_CONFIG.brandName} Home`}
    >
      <img
        src={STORE_CONFIG.logoPath}
        alt={STORE_CONFIG.brandName}
        className={`${
          compact ? "h-6 sm:h-7" : isHeader ? "h-8 sm:h-9" : "h-9 sm:h-10"
        } w-auto object-contain ${isHeader ? "brightness-0 invert" : ""}`}
      />
    </Link>
  );
}
