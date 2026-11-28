import type { Product } from "@/types/store";

export function ProductStory({ product }: { product: Product }) {
  const specs = product.specs.filter(
    (spec) => !["guild", "origin guild"].includes(spec.label.trim().toLowerCase())
  );

  return (
    <section className="border-t border-outline-variant/50 pt-6">
      <div className="grid grid-cols-1 gap-7 items-start">
        <div>
          <h2 className="text-[20px] sm:text-[22px] font-bold text-on-surface">
            About this piece
          </h2>
          <p className="mt-3 text-[14px] leading-7 text-on-surface-variant">
            {product.story}
          </p>
        </div>

        <div>
          <h2 className="text-[20px] sm:text-[22px] font-bold text-on-surface mb-3">
            Product details
          </h2>
          <dl className="divide-y divide-outline-variant/50 border-y border-outline-variant/50">
            <div className="grid grid-cols-[minmax(110px,0.7fr)_1.3fr] gap-4 py-3 text-[13px]">
              <dt className="font-medium text-on-surface-variant">Material</dt>
              <dd className="text-on-surface">{product.material}</dd>
            </div>
            <div className="grid grid-cols-[minmax(110px,0.7fr)_1.3fr] gap-4 py-3 text-[13px]">
              <dt className="font-medium text-on-surface-variant">Technique</dt>
              <dd className="text-on-surface">{product.technique}</dd>
            </div>
            {specs.map((spec) => (
              <div key={spec.label} className="grid grid-cols-[minmax(110px,0.7fr)_1.3fr] gap-4 py-3 text-[13px]">
                <dt className="font-medium text-on-surface-variant">{spec.label}</dt>
                <dd className="text-on-surface">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
