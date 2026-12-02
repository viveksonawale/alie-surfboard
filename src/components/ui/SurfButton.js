import Link from "next/link";
import { cx } from "@/utils/cx";

const VARIANT_CLASSES = {
  primary:
    "bg-ocean-700 text-white hover:bg-ocean-800 active:bg-ocean-900 shadow-sm rounded-sm font-display tracking-wider uppercase",
  teal:
    "bg-surf-teal-500 text-white hover:bg-surf-teal-600 active:bg-ocean-900 shadow-sm rounded-full font-display tracking-wider uppercase",
  oceanPill:
    "bg-ocean-950 text-white hover:bg-ocean-800 border border-white/15 rounded-full font-display tracking-wider uppercase shadow-md",
  outlineDark:
    "border-2 border-ocean-950 text-ocean-950 hover:bg-ocean-950 hover:text-white rounded-sm font-display tracking-wider uppercase",
};

const SIZE_CLASSES = {
  sm: "h-9 px-4 text-xs gap-1.5",
  md: "h-11 px-6 text-sm gap-2",
  lg: "h-12 px-8 text-base gap-2.5",
};

/**
 * Storefront CTA button supporting Next.js Link navigation and native button actions.
 */
export function SurfButton({
  href,
  variant = "primary",
  size = "md",
  leadingIcon: LeadingIcon,
  trailingIcon: TrailingIcon,
  className,
  children,
  ...props
}) {
  const classes = cx(
    "inline-flex items-center justify-center whitespace-nowrap select-none cursor-pointer transition-all duration-200",
    "outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400 focus-visible:ring-offset-2",
    VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] ?? SIZE_CLASSES.md,
    className
  );

  const content = (
    <>
      {LeadingIcon ? <LeadingIcon size={18} aria-hidden="true" /> : null}
      <span>{children}</span>
      {TrailingIcon ? <TrailingIcon size={18} aria-hidden="true" /> : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
