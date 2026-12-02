import { cx } from "@/utils/cx";

const BADGE_VARIANTS = {
  new: "bg-surf-teal-500 text-white rounded-full px-2 py-0.5 font-display text-[10px] tracking-widest uppercase",
  bestseller:
    "bg-ocean-950 text-white rounded-full px-2 py-0.5 font-display text-[10px] tracking-widest uppercase",
  teal: "bg-surf-teal-400/15 text-surf-teal-600 rounded-full px-3 py-0.5 text-caption-1-semibold uppercase tracking-wider",
  ocean:
    "bg-ocean-900 text-white rounded-full px-3 py-0.5 text-caption-1-semibold uppercase tracking-wider",
};

/**
 * Storefront label badge (e.g., NEW or BEST SELLER tags).
 */
export function SurfBadge({ variant = "new", className, children, ...props }) {
  return (
    <span
      className={cx(
        "inline-flex items-center justify-center whitespace-nowrap select-none",
        BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.new,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
