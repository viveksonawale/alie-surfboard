import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine } from "@remixicon/react";
import { PriceText } from "@/components/shared/PriceText";
import { SurfButton } from "@/components/ui/SurfButton";

/**
 * "02 ACCESSORIES" teaser grid showcasing fins, leashes, bags, and surf wax.
 */
export function AccessoriesTeaserSection({ accessories = [] }) {
  if (!accessories.length) {
    return null;
  }

  return (
    <section
      aria-label="Surfboard accessories teaser"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-start gap-2">
              <span className="font-mono text-xs font-bold text-surf-teal-600 mt-1">
                02
              </span>
              <h2 className="font-display text-3xl sm:text-4xl tracking-[0.06em] uppercase text-ocean-950">
                Surf Essentials & Accessories
              </h2>
            </div>
            <p className="mt-2 max-w-lg font-sans text-sm sm:text-base text-text-secondary">
              Pair your quiver with fiberglass fins, comp leashes, thermal board
              bags, and tropical wax built for warm-water sessions.
            </p>
          </div>

          <SurfButton
            href="/accessories"
            variant="outlineDark"
            size="md"
            trailingIcon={RiArrowRightLine}
          >
            All Accessories
          </SurfButton>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {accessories.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-ocean-950/12 bg-white transition-all duration-300 hover:border-surf-teal-500/70 hover:shadow-lg"
            >
              <Link
                href={`/products/${item.slug}`}
                className="relative flex aspect-square items-center justify-center bg-slate-50 p-6 overflow-hidden"
              >
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  width={180}
                  height={180}
                  className="h-40 w-40 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-surf-teal-600">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg tracking-[0.03em] uppercase text-ocean-950 group-hover:text-ocean-700 transition-colors">
                    <Link href={`/products/${item.slug}`}>{item.name}</Link>
                  </h3>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-ocean-950/8 pt-3">
                  <PriceText
                    priceInr={item.priceInr}
                    priceUsd={item.priceUsd}
                    className="font-display text-lg text-ocean-950"
                  />
                  <Link
                    href={`/products/${item.slug}`}
                    className="inline-flex items-center gap-1 font-sans text-xs font-semibold uppercase tracking-wider text-ocean-700 hover:text-surf-teal-600 transition-colors"
                  >
                    <span>View</span>
                    <RiArrowRightLine size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
