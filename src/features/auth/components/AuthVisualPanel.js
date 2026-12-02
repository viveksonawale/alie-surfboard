import Image from "next/image";
import { RiCheckLine, RiShieldCheckLine } from "@remixicon/react";

const TRACKING_STEPS = [
  { label: "Ordered", done: true },
  { label: "Making", done: true },
  { label: "Shipped", active: true },
  { label: "Out for Delivery", done: false },
  { label: "Delivered", done: false },
];

/**
 * Branded deep-ocean visual panel for the split-screen auth layout,
 * mirroring the Alie Surfboards hero aesthetic and order-tracking promise.
 */
export function AuthVisualPanel() {
  return (
    <aside
      aria-label="Alie Surfboards member highlights"
      className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-ocean-600 via-ocean-800 to-ocean-950 px-6 py-12 text-white sm:px-10 lg:px-14 lg:pt-32 lg:pb-14"
    >
      {/* Concentric Ripple Arcs & Subtle Teal Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -end-28 top-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full border border-white/10" />
        <div className="absolute -end-44 top-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full border border-white/10" />
        <div className="absolute -end-60 top-1/2 -translate-y-1/2 h-[920px] w-[920px] rounded-full border border-surf-teal-300/15" />
        <div className="absolute -top-20 end-1/4 h-72 w-72 rounded-full bg-surf-teal-400/15 blur-3xl" />
      </div>

      {/* Top Editorial Framing */}
      <div className="relative z-10 max-w-md">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
          <RiShieldCheckLine
            size={16}
            className="text-surf-teal-300"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-surf-teal-300">
            Alie Quiver Access
          </span>
        </div>

        <h2 className="mt-5 font-display text-3xl sm:text-4xl leading-[1.02] tracking-[0.04em] uppercase text-white">
          Track Every Shape From Shaping Bay To Shoreline.
        </h2>
        <p className="mt-3 font-sans text-sm sm:text-base text-white/80 leading-relaxed">
          Follow custom wooden builds, manage saved delivery addresses across
          India and international shipping, and reorder surf essentials in one
          place.
        </p>
      </div>

      {/* Center Showcase Card: Coastal Photo + Floating Surfboard + Live Order Stepper */}
      <div className="relative z-10 my-8 lg:my-auto">
        <div className="relative rounded-3xl border border-white/15 bg-ocean-950/55 p-4 sm:p-5 backdrop-blur-xl shadow-2xl">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/decorative/board-wooden-entry.jpg"
              alt="Handcrafted Alie surfboard overlooking the ocean"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 via-ocean-950/20 to-transparent" />
            <div className="absolute bottom-3 start-4 end-4 flex items-end justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-surf-teal-300">
                  Order #ALIE-2048
                </span>
                <p className="font-display text-lg tracking-wide uppercase text-white">
                  Paulownia Heirloom 9&apos;0&quot;
                </p>
              </div>
              <span className="rounded-full bg-surf-teal-500 px-3 py-1 font-display text-[11px] tracking-widest uppercase text-white">
                In Transit
              </span>
            </div>
          </div>

          {/* 5-Stage Tracking Stepper Preview */}
          <div className="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2">
            {TRACKING_STEPS.map((step) => (
              <div
                key={step.label}
                className="flex flex-col items-center gap-1.5 text-center"
              >
                <span
                  className={
                    step.done
                      ? "inline-flex h-6 w-6 items-center justify-center rounded-full bg-surf-teal-500 text-white"
                      : step.active
                        ? "inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-surf-teal-300 bg-surf-teal-400/20 text-surf-teal-300"
                        : "inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/40"
                  }
                >
                  {step.done ? (
                    <RiCheckLine size={13} aria-hidden="true" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  )}
                </span>
                <span
                  className={
                    step.done || step.active
                      ? "font-sans text-[11px] font-semibold text-white leading-tight"
                      : "font-sans text-[11px] text-white/50 leading-tight"
                  }
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Brand Footer Note */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/70 font-sans">
        <span>Handcrafted Foam &amp; Wooden Surfboards</span>
        <span className="font-mono tracking-wider uppercase text-surf-teal-300">
          India · Worldwide
        </span>
      </div>
    </aside>
  );
}
