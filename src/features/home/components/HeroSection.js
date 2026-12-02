"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import { SurfBadge } from "@/components/ui/SurfBadge";
import { SurfButton } from "@/components/ui/SurfButton";
import { useCurrency } from "@/hooks/useCurrency";
import { cx } from "@/utils/cx";

/**
 * Interactive split-screen hero showcasing featured Alie Surfboards straddling
 * the light coastal left panel and deep ocean-blue right canvas.
 */
export function HeroSection({ slides = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { format } = useCurrency();

  if (!slides.length) {
    return null;
  }

  const current = slides[activeIndex] ?? slides[0];
  const prevIndex = (activeIndex - 1 + slides.length) % slides.length;
  const nextIndex = (activeIndex + 1) % slides.length;

  const handlePrev = () => setActiveIndex(prevIndex);
  const handleNext = () => setActiveIndex(nextIndex);

  return (
    <section
      aria-label="Featured surfboards showcase"
      className="relative w-full overflow-hidden bg-white"
    >
      <div className="relative grid min-h-[680px] lg:min-h-[760px] grid-cols-1 lg:grid-cols-[38%_62%]">
        {/* Left Light Panel: Vertical Indicators & Ghosted Quiver Silhouettes */}
        <div className="relative hidden lg:flex flex-col justify-between bg-gradient-to-b from-slate-50 via-white to-slate-100/80 px-10 pt-32 pb-12">
          <div className="flex items-center gap-8 my-auto">
            {/* Vertical Slide Pagination Dots */}
            <div
              className="flex flex-col items-center gap-4 z-10"
              role="tablist"
              aria-label="Hero board slides"
            >
              {slides.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={cx(
                      "flex h-5 w-5 items-center justify-center rounded-full transition-all duration-300 cursor-pointer",
                      "outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400",
                      isSelected
                        ? "border-2 border-ocean-950 scale-110"
                        : "hover:scale-110"
                    )}
                  >
                    <span
                      className={cx(
                        "rounded-full transition-all duration-300",
                        isSelected
                          ? "h-2 w-2 bg-ocean-950"
                          : "h-1.5 w-1.5 bg-ocean-950/35 hover:bg-ocean-950/65"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Ghosted Preview Silhouettes of Adjacent Boards */}
            <div className="relative flex flex-1 items-center justify-center gap-4 pe-16 select-none">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={`Previous board: ${slides[prevIndex].title}`}
                className="group relative h-52 w-20 opacity-25 hover:opacity-50 transition-all duration-300 cursor-pointer grayscale"
              >
                <Image
                  src={slides[prevIndex].imageUrl}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={`Next board: ${slides[nextIndex].title}`}
                className="group relative h-72 w-28 opacity-35 hover:opacity-65 transition-all duration-300 cursor-pointer grayscale"
              >
                <Image
                  src={slides[nextIndex].imageUrl}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </button>
            </div>
          </div>

          {/* Bottom-left slide index readout */}
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-ocean-950/55 uppercase">
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
            <span className="h-px w-10 bg-ocean-950/20" />
            <span>ALIE QUIVER</span>
          </div>
        </div>

        {/* Centerpiece Surfboard Straddling the Split Boundary (Desktop) */}
        <div className="pointer-events-none hidden lg:flex absolute inset-y-0 start-[38%] -translate-x-1/2 z-20 items-center justify-center pt-16">
          <div
            key={current.id}
            className="relative h-[500px] xl:h-[560px] w-[210px] drop-shadow-[0_28px_36px_rgba(4,22,51,0.38)] transition-all duration-500 animate-[fadeIn_0.35s_ease-out]"
          >
            <Image
              src={current.imageUrl}
              alt={current.title}
              fill
              priority
              sizes="220px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Right Ocean-Blue Panel: Concentric Ripples, Headline, Price & CTA */}
        <div className="relative flex flex-col justify-between bg-gradient-to-br from-ocean-600 via-ocean-800 to-ocean-950 px-6 pt-28 pb-10 sm:px-12 lg:ps-32 lg:pe-14 lg:pt-36 lg:pb-12 text-white overflow-hidden">
          {/* Concentric Wave Ripple Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute -end-32 top-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full border border-white/10" />
            <div className="absolute -end-48 top-1/2 -translate-y-1/2 h-[760px] w-[760px] rounded-full border border-white/10" />
            <div className="absolute -end-64 top-1/2 -translate-y-1/2 h-[980px] w-[980px] rounded-full border border-surf-teal-300/15" />
            <div className="absolute -top-24 end-1/4 h-72 w-72 rounded-full bg-surf-teal-400/15 blur-3xl" />
          </div>

          {/* Mobile/Tablet Board Preview */}
          <div className="relative z-10 mx-auto mb-6 flex h-64 w-36 items-center justify-center lg:hidden">
            <Image
              src={current.imageUrl}
              alt={current.title}
              fill
              priority
              sizes="144px"
              className="object-contain drop-shadow-[0_18px_28px_rgba(4,22,51,0.45)]"
            />
          </div>

          {/* Main Hero Copy */}
          <div className="relative z-10 my-auto max-w-xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-sans text-xs font-semibold tracking-[0.22em] uppercase text-surf-teal-300">
                {current.subtitle}
              </span>
              {current.badge ? (
                <SurfBadge variant="new">{current.badge}</SurfBadge>
              ) : null}
            </div>

            <h1 className="mt-3 font-display text-5xl sm:text-6xl xl:text-7xl leading-[0.95] tracking-[0.03em] uppercase text-white">
              {current.title}
            </h1>

            <p className="mt-4 max-w-md font-sans text-base sm:text-lg text-white/80 leading-relaxed">
              {current.description}
            </p>

            {/* Price & Primary Pill CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <span className="font-display text-3xl sm:text-4xl tracking-wide text-white">
                {format({
                  priceInr: current.priceInr,
                  priceUsd: current.priceUsd,
                })}
              </span>

              <SurfButton
                href={`/products/${current.slug}`}
                variant="teal"
                size="lg"
                trailingIcon={RiArrowRightLine}
              >
                Explore Board
              </SurfButton>
            </div>
          </div>

          {/* Bottom Controls: Prev / Next + Editorial Story Preview */}
          <div className="relative z-10 mt-10 flex flex-wrap items-end justify-between gap-6">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={handlePrev}
                className="group inline-flex items-center gap-2 font-display text-sm tracking-[0.14em] uppercase text-white/80 hover:text-surf-teal-300 transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400 rounded-sm"
              >
                <RiArrowLeftLine
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
                <span>Prev</span>
              </button>

              <span className="h-4 w-px bg-white/20" aria-hidden="true" />

              <button
                type="button"
                onClick={handleNext}
                className="group inline-flex items-center gap-2 font-display text-sm tracking-[0.14em] uppercase text-white/80 hover:text-surf-teal-300 transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400 rounded-sm"
              >
                <span>Next</span>
                <RiArrowRightLine
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </div>

            {/* Mobile Dot Indicators */}
            <div className="flex items-center gap-2 lg:hidden">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cx(
                    "h-2 rounded-full transition-all cursor-pointer",
                    idx === activeIndex
                      ? "w-6 bg-surf-teal-400"
                      : "w-2 bg-white/35"
                  )}
                />
              ))}
            </div>

            {/* Editorial Preview Mini-Card */}
            <Link
              href="/surfboards"
              className="group hidden sm:flex items-center gap-3 rounded-xl border border-white/15 bg-ocean-950/60 p-2 pe-4 backdrop-blur-md transition-all hover:border-surf-teal-400/60 hover:bg-ocean-950/80"
            >
              <div className="relative h-12 w-16 overflow-hidden rounded-lg">
                <Image
                  src="/images/decorative/board-wooden-entry.jpg"
                  alt="Explore the full Alie Surfboards lineup"
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xs tracking-[0.12em] uppercase text-surf-teal-300">
                  View Full Quiver
                </span>
                <span className="font-sans text-xs text-white/75">
                  Foam & Wooden Shapes
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
