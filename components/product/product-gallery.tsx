"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

interface ProductGalleryProps {
  title: string;
  images: string[];
  activeImage: string;
  onSelectImage: (src: string) => void;
}

export function ProductGallery({
  title,
  images,
  activeImage,
  onSelectImage,
}: ProductGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const uniqueImages = Array.from(new Set([...images, activeImage].filter(Boolean)));
  const currentIndex = Math.max(0, uniqueImages.indexOf(activeImage));
  const displaySrc = uniqueImages[currentIndex] || activeImage;

  const handlePrev = () => {
    const nextIdx = (currentIndex - 1 + uniqueImages.length) % uniqueImages.length;
    onSelectImage(uniqueImages[nextIdx]);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % uniqueImages.length;
    onSelectImage(uniqueImages[nextIdx]);
  };

  return (
    <>
      <div className="flex flex-col-reverse md:flex-row gap-3">
        {/* Vertical Thumbnails on Desktop, Horizontal on Mobile */}
        {uniqueImages.length > 1 && (
          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto no-scrollbar md:w-[76px] shrink-0">
            {uniqueImages.map((src, idx) => {
              const isCurrent = src === displaySrc;
              return (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => onSelectImage(src)}
                  aria-label={`View image ${idx + 1}`}
                  className={`w-16 h-16 md:w-[72px] md:h-[72px] rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                    isCurrent
                      ? "border-secondary-container ring-2 ring-secondary-container/30"
                      : "border-outline-variant/50 hover:border-primary/60 opacity-80 hover:opacity-100"
                  }`}
                >
                  <img
                    src={src}
                    alt={`${title} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Main Image Stage */}
        <div className="relative flex-1 aspect-square rounded-2xl overflow-hidden bg-surface-container-low border border-outline-variant/40 group">
          <img
            src={displaySrc}
            alt={title}
            onClick={() => setLightboxOpen(true)}
            className="w-full h-full object-cover cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.02]"
          />

          {/* Top-right Zoom / Enlarge button */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Enlarge product image"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 hover:bg-surface-container-lowest text-on-surface flex items-center justify-center shadow-md cursor-pointer"
          >
            <Expand className="w-4 h-4" />
          </button>

          {/* Counter Pill (always visible on mobile, subtle on desktop) */}
          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/65 text-white text-[11px] font-semibold backdrop-blur-xs">
            {currentIndex + 1} / {uniqueImages.length}
          </div>

          {uniqueImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous product image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface-container-lowest/85 hover:bg-surface-container-lowest text-on-surface flex items-center justify-center shadow-md cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next product image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface-container-lowest/85 hover:bg-surface-container-lowest text-on-surface flex items-center justify-center shadow-md cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {uniqueImages.length > 1 && (
        <div className="mt-4 space-y-3">
          {uniqueImages.map((src, idx) =>
            idx === currentIndex ? null : (
              <img
                key={`detail-${src}-${idx}`}
                src={src}
                alt={`${title} detail ${idx + 1}`}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-xl border border-outline-variant/40 bg-surface-container-low object-cover"
              />
            )
          )}
        </div>
      )}

      {/* Enlargement Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product image"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative max-w-3xl w-full max-h-[85vh] flex items-center justify-center">
            <img
              src={displaySrc}
              alt={title}
              className="max-h-[82vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
