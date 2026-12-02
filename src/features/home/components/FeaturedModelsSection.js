"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";
import { SurfBadge } from "@/components/ui/SurfBadge";
import { SurfButton } from "@/components/ui/SurfButton";
import { useCurrency } from "@/hooks/useCurrency";
import { cx } from "@/utils/cx";

/**
 * "01 SURF SHOP / FEATURED MODELS" interactive carousel inspired by the
 * framed vertical-board storefront showcase.
 */
export function FeaturedModelsSection({ boards = [] }) {
  const [activeIndex, setActiveIndex] = useState(1 < boards.length ? 1 : 0);
  const { format } = useCurrency();

  if (!boards.length) {
    return null;
  }

  const total = boards.length;
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  // Build a centered 5-item window on desktop around activeIndex
  const visibleOffsets = [-2, -1, 0, 1, 2];

  return (
    <section
      aria-label="Featured surfboard models"
      className="relative overflow-hidden bg-slate-50/70 py-20 sm:py-24 border-y border-ocean-950/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="relative flex flex-col items-center justify-center text-center">
          {/* Subtle Crossed-Board Watermark */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 80"
            className="pointer-events-none absolute -top-4 h-24 w-36 text-ocean-950/[0.04]"
            fill="currentColor"
          >
            <ellipse cx="60" cy="40" rx="10" ry="38" transform="rotate(-35 60 40)" />
            <ellipse cx="60" cy="40" rx="10" ry="38" transform="rotate(35 60 40)" />
          </svg>

          <div className="relative inline-flex items-start gap-2">
            <span className="font-mono text-xs font-bold text-surf-teal-600 mt-1">
              01
            </span>
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -start-3 bottom-1.5 h-3 w-20 bg-surf-teal-400/35"
              />
              <h2 className="relative font-display text-4xl sm:text-5xl tracking-[0.08em] uppercase text-ocean-950">
                Surf Shop
              </h2>
            </div>
          </div>

          <p className="mt-1.5 font-sans text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-text-secondary">
            Featured Models
          </p>

          {/* Top-Right Pagination Dots (Desktop) */}
          <div
            className="mt-5 flex items-center gap-2.5 md:mt-0 md:absolute md:end-0 md:top-1/2 md:-translate-y-1/2"
            role="tablist"
            aria-label="Featured board pagination"
          >
            {boards.map((board, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={board.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Select ${board.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cx(
                    "h-2.5 w-2.5 rounded-full transition-all duration-200 cursor-pointer",
                    "outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400",
                    selected
                      ? "bg-surf-teal-500 ring-2 ring-surf-teal-400/40 scale-110"
                      : "bg-ocean-950/20 hover:bg-ocean-950/45"
                  )}
                />
              );
            })}
          </div>
        </div>

        {/* Carousel Track */}
        <div className="relative mt-14 flex items-center justify-center">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous featured surfboard"
            className="z-20 me-2 sm:me-4 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ocean-950/15 bg-white text-ocean-950 shadow-sm transition-all hover:border-surf-teal-500 hover:text-surf-teal-600 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400"
          >
            <RiArrowLeftSLine size={24} aria-hidden="true" />
          </button>

          {/* Cards Viewport */}
          <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 items-end">
            {visibleOffsets.map((offset) => {
              const idx = (activeIndex + offset + total) % total;
              const board = boards[idx];
              const isCenter = offset === 0;
              const isEdge = Math.abs(offset) === 2;

              return (
                <article
                  key={`${board.id}-${offset}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={cx(
                    "group relative flex flex-col items-center text-center transition-all duration-300",
                    offset !== 0 && "hidden sm:flex",
                    isEdge && "hidden lg:flex opacity-55 hover:opacity-90"
                  )}
                >
                  <Link
                    href={`/products/${board.slug}`}
                    className="relative flex w-full flex-col items-center outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400 rounded-xl"
                  >
                    {/* Framed Vertical Card Container */}
                    <div className="relative flex h-64 w-full max-w-[190px] items-center justify-center">
                      {/* Offset Teal Accent Block on Active Card */}
                      {isCenter ? (
                        <span
                          aria-hidden="true"
                          className="absolute -start-3 top-7 h-36 w-20 bg-surf-teal-400/30 transition-all duration-300"
                        />
                      ) : null}

                      {/* Outer Frame */}
                      <div
                        className={cx(
                          "relative h-56 w-40 border-[5px] bg-white transition-all duration-300",
                          isCenter
                            ? "border-surf-teal-400 shadow-lg scale-[1.03]"
                            : "border-ocean-950 group-hover:border-ocean-700"
                        )}
                      />

                      {/* Board Graphic Overlapping Top/Bottom */}
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <div className="relative h-64 w-28 transition-transform duration-300 group-hover:-translate-y-1.5">
                          <Image
                            src={board.imageUrl}
                            alt={board.name}
                            fill
                            sizes="120px"
                            className="object-contain drop-shadow-md"
                          />
                        </div>
                      </div>

                      {/* Optional Badge */}
                      {board.badge ? (
                        <div className="absolute end-1 top-6 z-10">
                          <SurfBadge
                            variant={
                              board.badge === "NEW" ? "new" : "bestseller"
                            }
                          >
                            {board.badge}
                          </SurfBadge>
                        </div>
                      ) : null}
                    </div>

                    {/* Metadata */}
                    <span className="mt-4 font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-text-secondary">
                      {board.category}
                    </span>
                    <h3 className="mt-1 font-display text-xl tracking-[0.03em] uppercase text-ocean-950 group-hover:text-ocean-700 transition-colors">
                      {board.name}
                    </h3>
                    <span
                      className={cx(
                        "mt-1 font-display text-lg tracking-wide",
                        isCenter ? "text-ocean-950" : "text-surf-teal-600"
                      )}
                    >
                      {format({
                        priceInr: board.priceInr,
                        priceUsd: board.priceUsd,
                      })}
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next featured surfboard"
            className="z-20 ms-2 sm:ms-4 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ocean-950/15 bg-white text-ocean-950 shadow-sm transition-all hover:border-surf-teal-500 hover:text-surf-teal-600 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400"
          >
            <RiArrowRightSLine size={24} aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Storefront CTA */}
        <div className="mt-12 flex justify-center">
          <SurfButton href="/surfboards" variant="primary" size="lg">
            Visit Surf Shop
          </SurfButton>
        </div>
      </div>
    </section>
  );
}
