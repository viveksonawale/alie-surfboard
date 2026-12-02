import Image from "next/image";
import { RiArrowRightLine } from "@remixicon/react";
import { SurfButton } from "@/components/ui/SurfButton";

/**
 * "OUR STORY" full-bleed ocean banner with right-aligned turquoise-framed card
 * linking to /about.
 */
export function BrandStorySection({ story }) {
  if (!story) {
    return null;
  }

  return (
    <section
      aria-label="Alie Surfboards brand story"
      className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-32"
    >
      {/* Full-Bleed Ocean & Surfer Background */}
      <div className="absolute inset-0">
        <Image
          src={story.imageSrc}
          alt={story.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-left"
        />
        {/* Soft top & right white edge fades matching the editorial composition */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white via-white/25 to-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-white/60 lg:to-white/35"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center lg:justify-end">
          {/* Offset Turquoise Frame + White Card */}
          <div className="relative w-full max-w-xl pt-3 px-2 sm:px-3">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 bottom-4 rounded-[32px] bg-surf-teal-400/80 shadow-lg"
            />
            <div className="relative rounded-[28px] bg-white px-7 py-10 text-center shadow-xl sm:px-12 sm:py-14">
              <span className="font-sans text-sm font-medium tracking-wide text-surf-teal-600">
                {story.eyebrow}
              </span>

              <h2 className="mt-1.5 font-display text-4xl sm:text-5xl tracking-[0.06em] uppercase text-surf-teal-500">
                {story.heading}
              </h2>

              <h3 className="mt-4 font-sans text-base sm:text-lg font-bold text-ocean-950">
                {story.subheading}
              </h3>

              <p className="mt-3 font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
                {story.body}
              </p>

              <div className="mt-8 flex justify-center">
                <SurfButton
                  href={story.ctaHref}
                  variant="teal"
                  size="lg"
                  trailingIcon={RiArrowRightLine}
                >
                  {story.ctaLabel}
                </SurfButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
