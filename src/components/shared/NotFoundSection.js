"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { GradientWave } from "@/components/ui/gradient-wave";

const OCEAN_PALETTES = [
  { hex: "#38BDF8", soft: "#BAE6FD", label: "#38BDF8" },
  { hex: "#0452A5", soft: "#93C5FD", label: "#0452A5" },
  { hex: "#14B8A8", soft: "#99F6E4", label: "#14B8A8" },
  { hex: "#0EA5E9", soft: "#7DD3FC", label: "#0EA5E9" },
  { hex: "#1D4ED8", soft: "#BFDBFE", label: "#1D4ED8" },
];

const WAVE_NOISE_FREQ = [0.0001, 0.0009];
const WAVE_DEFORM = { incline: 0.5, noiseAmp: 250, noiseFlow: 5 };

/**
 * Centered 404 page over an interactive white-and-blue WebGL GradientWave canvas.
 * Pressing Space or clicking the color pill cycles through coastal blue wave palettes.
 */
export function NotFoundSection() {
  const [paletteIndex, setPaletteIndex] = useState(0);
  const active = OCEAN_PALETTES[paletteIndex];

  const cyclePalette = useCallback(() => {
    setPaletteIndex((prev) => (prev + 1) % OCEAN_PALETTES.length);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.code !== "Space") return;
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "button" || tag === "a") {
        return;
      }
      event.preventDefault();
      cyclePalette();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cyclePalette]);

  const waveColors = useMemo(
    () => [
      "#ffffff",
      active.soft,
      "#ffffff",
      active.hex,
      "#ffffff",
      active.soft,
    ],
    [active]
  );

  return (
    <section
      aria-label="404 Page not found"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background-full px-6 py-16"
    >
      {/* White & Blue WebGL GradientWave Background */}
      <GradientWave
        colors={waveColors}
        noiseFrequency={WAVE_NOISE_FREQ}
        deform={WAVE_DEFORM}
      />

      {/* Soft light atmospheric veil to keep text crisp across all blue waves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-background-full/35"
      />

      {/* Centered 404 Content Matching Reference Structure */}
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center text-center">
        <p
          className="font-display text-7xl sm:text-8xl leading-none tracking-tight select-none transition-colors duration-300"
          style={{ color: active.hex }}
        >
          404
        </p>

        <h1 className="mt-3 font-display text-3xl sm:text-4xl tracking-wide text-ocean-950">
          Page not found
        </h1>

        <p className="mt-3 font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
          That link isn&apos;t available. Head home, open a random wave color,
          or try hitting{" "}
          <kbd className="inline-flex items-center rounded-md border border-ocean-950/20 bg-background-full/90 px-2 py-0.5 font-mono text-xs font-medium text-ocean-950 shadow-2xs">
            space
          </kbd>{" "}
          to change your colour.
        </p>

        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-ocean-950 px-7 py-2.5 font-sans text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ocean-800 outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400 focus-visible:ring-offset-2"
          >
            Go home
          </Link>

          <button
            type="button"
            onClick={cyclePalette}
            aria-label={`Change wave color, current ${active.label}`}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-ocean-950/15 bg-background-full/95 px-6 py-2.5 font-mono text-sm font-medium text-ocean-950 shadow-sm transition-all hover:bg-background-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400 focus-visible:ring-offset-2"
          >
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-full transition-colors duration-300"
              style={{ backgroundColor: active.hex }}
            />
            <span>{active.label}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
