import Image from "next/image";
import Link from "next/link";
import { RiMailLine, RiWaterFlashLine } from "@remixicon/react";
import {
  BRAND_CONTACT,
  FOOTER_COMPANY_LINKS,
  FOOTER_POLICY_LINKS,
  FOOTER_SHOP_LINKS,
} from "@/lib/constants/navigation";

const SOCIAL_ICON_MAP = {
  Instagram: "/images/icons/social/instagram.svg",
  X: "/images/icons/social/x.svg",
  LinkedIn: "/images/icons/social/linkedin.svg",
};

/**
 * Storefront footer with Alie branding, sitemap navigation, policies, and social links.
 */
export function Footer() {
  return (
    <footer className="bg-ocean-950 text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="inline-flex items-center gap-3 w-fit">
              <span className="inline-flex items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <Image
                  src="/images/branding/alie-logo.png"
                  alt="Alie Surfboards"
                  width={44}
                  height={44}
                  className="h-9 w-auto object-contain"
                />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-extrabold tracking-wider uppercase text-white">
                  ALIE
                </span>
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-surf-teal-300">
                  Surfboards
                </span>
              </div>
            </Link>

            <p className="max-w-xs text-body-2-regular text-white/75 leading-relaxed">
              Handcrafted foam and wooden surfboards shaped for ocean glide,
              durability, and everyday stoke across India and beyond.
            </p>

            <a
              href={`mailto:${BRAND_CONTACT.email}`}
              className="inline-flex items-center gap-2 text-body-2-medium text-surf-teal-300 hover:text-white transition-colors w-fit"
            >
              <RiMailLine size={16} aria-hidden="true" />
              <span>{BRAND_CONTACT.email}</span>
            </a>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-display text-sm font-extrabold tracking-[0.18em] uppercase text-surf-teal-300">
              Surf Shop
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-2-regular text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-display text-sm font-extrabold tracking-[0.18em] uppercase text-surf-teal-300">
              Company & Orders
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-2-regular text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Social */}
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="font-display text-sm font-extrabold tracking-[0.18em] uppercase text-surf-teal-300">
                Policies
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {FOOTER_POLICY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body-2-regular text-white/75 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-extrabold tracking-[0.18em] uppercase text-surf-teal-300">
                Follow Us
              </h3>
              <div className="mt-3 flex items-center gap-2.5">
                {BRAND_CONTACT.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Alie Surfboards on ${social.name}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all hover:border-surf-teal-300 hover:bg-surf-teal-400/20"
                  >
                    <Image
                      src={SOCIAL_ICON_MAP[social.name]}
                      alt={social.name}
                      width={18}
                      height={18}
                      className="h-4 w-4 invert"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-caption-1-regular text-white/60">
            © {new Date().getFullYear()} Alie Surfboards. All rights reserved.
          </p>
          <div className="inline-flex items-center gap-2 text-caption-1-medium text-surf-teal-300">
            <RiWaterFlashLine size={16} aria-hidden="true" />
            <span>Crafted for clean lines and open water</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
