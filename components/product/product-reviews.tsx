"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/types/store";

type ReviewFilter = "all" | "photos" | "five";

export function ProductReviews({ product }: { product: Product }) {
  const reviews = product.reviews;
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [expanded, setExpanded] = useState(false);
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    if (filter === "photos") return reviews.filter((review) => (review.photos?.length ?? 0) > 0);
    if (filter === "five") return reviews.filter((review) => review.rating === 5);
    return reviews;
  }, [reviews, filter]);

  const visible = expanded ? filtered : filtered.slice(0, 4);
  const photoCount = reviews.filter((review) => (review.photos?.length ?? 0) > 0).length;
  const fiveStarCount = reviews.filter((review) => review.rating === 5).length;

  return (
    <section
      id="reviews"
      className="border-t border-outline-variant/50 pt-6"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-[20px] sm:text-[22px] font-bold text-on-surface">
              Customer reviews
            </h2>
            <p className="mt-1 text-[13px] text-on-surface-variant">
              <span className="font-semibold text-on-surface">{product.rating.toFixed(1)} out of 5</span>
              <span aria-hidden="true"> | </span>
              {product.reviewsCountLabel} ratings
            </p>
          </div>
        </div>

        {reviews.length > 0 ? (
          <>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium cursor-pointer ${
                  filter === "all"
                    ? "border-on-surface bg-on-surface text-surface-container-lowest"
                    : "border-outline-variant text-on-surface hover:bg-surface-container-low"
                }`}
              >
                All reviews ({reviews.length})
              </button>
              {photoCount > 0 && (
                <button
                  type="button"
                  onClick={() => setFilter("photos")}
                  className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium cursor-pointer ${
                    filter === "photos"
                      ? "border-on-surface bg-on-surface text-surface-container-lowest"
                      : "border-outline-variant text-on-surface hover:bg-surface-container-low"
                  }`}
                >
                  With photos ({photoCount})
                </button>
              )}
              {fiveStarCount > 0 && (
                <button
                  type="button"
                  onClick={() => setFilter("five")}
                  className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium cursor-pointer ${
                    filter === "five"
                      ? "border-on-surface bg-on-surface text-surface-container-lowest"
                      : "border-outline-variant text-on-surface hover:bg-surface-container-low"
                  }`}
                >
                  5 stars ({fiveStarCount})
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
              {visible.map((review) => {
                const voted = Boolean(helpfulVotes[review.id]);
                return (
                  <article key={review.id} className="border-t border-outline-variant/50 py-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-on-surface">{review.author}</span>
                        {review.verified && (
                          <span className="text-[11px] text-on-surface-variant">Verified purchase</span>
                        )}
                      </div>
                      <time className="text-[12px] text-on-surface-variant">{review.date}</time>
                    </div>

                    <p className="text-[12px] text-on-surface-variant">
                      {review.rating} out of 5
                      {review.variantPurchased && ` | ${review.variantPurchased}`}
                    </p>
                    <p className="text-[14px] leading-6 text-on-surface">{review.comment}</p>

                    {review.photos && review.photos.length > 0 && (
                      <div className="flex gap-2 pt-1">
                        {review.photos.map((photo, index) => (
                          <img
                            key={`${review.id}-${index}`}
                            src={photo}
                            alt={`Customer photo ${index + 1}`}
                            className="h-20 w-20 rounded-md border border-outline-variant/50 object-cover"
                          />
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setHelpfulVotes((previous) => ({ ...previous, [review.id]: !voted }))}
                      aria-pressed={voted}
                      className="pt-1 text-[12px] text-on-surface-variant underline underline-offset-2 hover:text-on-surface cursor-pointer"
                    >
                      Helpful ({review.helpfulCount + (voted ? 1 : 0)})
                    </button>
                  </article>
                );
              })}
            </div>

            {filtered.length > 4 && (
              <button
                type="button"
                onClick={() => setExpanded((current) => !current)}
                className="text-[13px] font-semibold text-primary underline underline-offset-2 cursor-pointer"
              >
                {expanded ? "Show fewer reviews" : `Show all ${filtered.length} reviews`}
              </button>
            )}
          </>
        ) : (
          <p className="border-t border-outline-variant/50 pt-4 text-[14px] text-on-surface-variant">
            No written reviews yet.
          </p>
        )}
      </div>
    </section>
  );
}
