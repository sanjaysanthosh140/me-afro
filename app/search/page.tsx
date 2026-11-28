import { Suspense } from "react";
import { SearchListing } from "@/components/catalog/search-listing";

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1440px] mx-auto px-4 lg:px-10 py-10 text-[14px] text-on-surface-variant">
          Loading artisanal catalog...
        </div>
      }
    >
      <SearchListing />
    </Suspense>
  );
}
