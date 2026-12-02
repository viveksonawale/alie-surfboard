import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine } from "@remixicon/react";
import { SurfButton } from "@/components/ui/SurfButton";

/**
 * Dual entry section directing shoppers to Foam Surfboards or Wooden Surfboards.
 */
export function BoardTypeEntrySection({ entries = [] }) {
  if (!entries.length) {
    return null;
  }

  return (
    <section
      aria-label="Choose your surfboard construction"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-surf-teal-600">
              Choose Your Craft
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl tracking-[0.04em] uppercase text-ocean-950">
              Foam or Wooden
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm sm:text-base text-text-secondary">
            Two distinct constructions built for Indian coastlines and open ocean
            swells—pick your ride.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-ocean-950/12 bg-slate-50/70 transition-all duration-300 hover:border-surf-teal-500/60 hover:shadow-xl"
            >
              <Link
                href={entry.href}
                className="relative aspect-[16/10] w-full overflow-hidden bg-ocean-950/5"
              >
                <Image
                  src={entry.imageSrc}
                  alt={entry.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/65 via-ocean-950/10 to-transparent" />
                <div className="absolute top-4 start-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 backdrop-blur-sm">
                  <span className="font-mono text-xs font-bold text-surf-teal-600">
                    {entry.index}
                  </span>
                  <span className="font-display text-xs tracking-[0.12em] uppercase text-ocean-950">
                    {entry.id} series
                  </span>
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-surf-teal-600">
                    {entry.tagline}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl tracking-[0.04em] uppercase text-ocean-950">
                    {entry.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
                    {entry.description}
                  </p>
                </div>

                <div className="mt-6">
                  <SurfButton
                    href={entry.href}
                    variant="primary"
                    size="md"
                    trailingIcon={RiArrowRightLine}
                  >
                    {entry.ctaLabel}
                  </SurfButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
