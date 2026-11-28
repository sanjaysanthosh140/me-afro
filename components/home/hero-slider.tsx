"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Flame } from "lucide-react";

const HERO_SLIDES = [
  {
    id: "baobab-heritage",
    badge: "SEASONAL GUILD SHOWCASE",
    title: "Heritage Meets Contemporary Craft",
    subtitle:
      "Hand-turned baobab bowls, Benin bronze casts, and mudcloth textiles direct from 14,200+ guild makers.",
    ctaLabel: "Shop Home & Kitchen",
    ctaHref: "/category/home-kitchen",
    featuredProductTitle: "Hand-Carved Baobab Hardwood Bowl",
    featuredProductSub: "Kisii Woodcraft Guild • CA$38.50 (30% OFF)",
    featuredHref: "/product/hand-carved-baobab-bowl",
    featuredImage: "/images/baobab-1.png",
    tags: [
      { label: "Baobab Bowls", href: "/category/home-kitchen/dining-table" },
      { label: "Kisii Soapstone", href: "/category/artisanal-crafts/soapstone-sculptures" },
      { label: "Adire Silk", href: "/category/womens-clothing/adire-wear" },
      { label: "Fulani Brass", href: "/category/jewelry-accessories/fulani-brass" },
      { label: "Whipped Shea", href: "/category/beauty-wellness/shea-baobab-care" },
    ],
  },
  {
    id: "indigo-kente",
    badge: "WEST AFRICAN TEXTILE EDIT",
    title: "Hand-Dyed Adire & Royal Kente Looms",
    subtitle:
      "Cassava-resist indigo robes from Abeokuta and narrow-strip handwoven stoles from Bonwire.",
    ctaLabel: "Explore Fashion & Silk",
    ctaHref: "/category/womens-clothing",
    featuredProductTitle: "African Print Silk Kimono Robe",
    featuredProductSub: "Lagos Indigo Atelier • CA$48.50 (-29%)",
    featuredHref: "/product/african-print-silk-kimono-robe",
    featuredImage: "/images/catalog/stitch-01-a-luxurious-handcrafted-african-print-silk-kimon.jpg",
    tags: [
      { label: "Silk Kimonos", href: "/category/womens-clothing/silk-kimonos" },
      { label: "Kente Stoles", href: "/category/womens-clothing/kente-stoles" },
      { label: "Maasai Sandals", href: "/category/womens-clothing/maasai-footwear" },
      { label: "Raffia Totes", href: "/category/womens-clothing/raffia-totes" },
    ],
  },
  {
    id: "shea-botanicals",
    badge: "COLD-PRESSED WELLNESS",
    title: "Pure Shea, Argan & Zanzibar Botanicals",
    subtitle:
      "Unrefined skincare harvested and whipped in small batches by women-owned cooperatives.",
    ctaLabel: "Shop Beauty & Wellness",
    ctaHref: "/category/beauty-wellness",
    featuredProductTitle: "Organic Whipped Shea & Baobab",
    featuredProductSub: "Tamale Women's Co-op • CA$18.50",
    featuredHref: "/product/organic-raw-whipped-shea-baobab",
    featuredImage: "/images/catalog/stitch-04-amber-glass-jar-of-organic-raw-whipped-shea-butt.jpg",
    tags: [
      { label: "Whipped Shea", href: "/category/beauty-wellness/shea-baobab-care" },
      { label: "Argan Elixirs", href: "/category/beauty-wellness/facial-elixirs" },
      { label: "Black Soap", href: "/category/beauty-wellness/black-soap-cleansers" },
      { label: "Soy Candles", href: "/category/beauty-wellness/aromatherapy-candles" },
    ],
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  const slide = HERO_SLIDES[index];

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const handleNext = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="px-3 md:px-4 lg:px-10 pt-3 md:pt-4">
      <div className="max-w-[1440px] mx-auto relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#fe932c] via-[#b86228] to-[#704120] text-on-primary shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] items-center gap-4 p-4 sm:p-6 md:px-10 md:py-7">
          {/* Left Narrative & CTAs */}
          <div className="space-y-3 z-10">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-lowest/20 backdrop-blur-xs text-[11px] font-bold uppercase tracking-wider text-on-primary">
              <Flame className="w-3.5 h-3.5 text-primary-fixed" />
              <span>{slide.badge}</span>
            </div>

            <h1 className="font-display text-[24px] sm:text-[32px] lg:text-[38px] leading-[1.15] font-bold tracking-tight text-on-primary">
              {slide.title}
            </h1>

            <p className="text-[13px] sm:text-[14px] text-primary-fixed/95 max-w-xl leading-relaxed">
              {slide.subtitle}
            </p>

            {/* Quick Category Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {slide.tags.map((tag) => (
                <Link
                  key={tag.href}
                  href={tag.href}
                  className="px-2.5 py-1 rounded-full bg-on-primary/15 hover:bg-on-primary/25 text-[11px] font-semibold text-on-primary transition-colors backdrop-blur-xs"
                >
                  {tag.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={slide.ctaHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-lowest text-primary font-display font-bold text-[13px] hover:bg-primary-fixed transition-colors shadow-sm"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/search?collection=deals"
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary-fixed hover:text-on-primary underline underline-offset-4"
              >
                Explore Flash Deals
              </Link>
            </div>
          </div>

          {/* Right Featured Co-op Impact Card (Compact height keeps deals above fold) */}
          <Link
            href={slide.featuredHref}
            className="group bg-surface-container-lowest/95 text-on-surface rounded-xl p-3 sm:p-3.5 flex items-center gap-3.5 shadow-lg hover:bg-surface-container-lowest transition-colors"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-surface-container shrink-0">
              <img
                src={slide.featuredImage}
                alt={slide.featuredProductTitle}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-tertiary mb-1">
                <span>Co-op Spotlight</span>
              </div>
              <h2 className="font-display font-bold text-[14px] sm:text-[15px] leading-snug text-on-surface line-clamp-2 group-hover:text-primary">
                {slide.featuredProductTitle}
              </h2>
              <p className="text-[12px] text-secondary font-semibold mt-0.5 truncate">
                {slide.featuredProductSub}
              </p>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary mt-1.5">
                View piece <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </Link>
        </div>

        {/* Slide Controls */}
        <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 pb-3">
          <div className="flex items-center gap-1.5">
            {HERO_SLIDES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}: ${item.title}`}
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === index ? "w-6 bg-surface-container-lowest" : "w-2 bg-on-primary/45"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous hero slide"
              className="w-7 h-7 rounded-full bg-black/25 hover:bg-black/40 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next hero slide"
              className="w-7 h-7 rounded-full bg-black/25 hover:bg-black/40 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
