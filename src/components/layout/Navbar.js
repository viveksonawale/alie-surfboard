"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  RiArrowDownSLine,
  RiCloseLine,
  RiMenuLine,
  RiShoppingBag3Line,
  RiUser3Line,
} from "@remixicon/react";
import { Counter } from "@/components/base/badges/counter";
import {
  ScrollFade,
  useScrollFade,
} from "@/components/foundations/scroll-fade/scroll-fade";
import { CountryFlag } from "@/components/shared/CountryFlag";
import { SurfBadge } from "@/components/ui/SurfBadge";
import { SurfButton } from "@/components/ui/SurfButton";
import { useCurrency } from "@/hooks/useCurrency";
import { COUNTRY_CURRENCIES } from "@/lib/constants/currencies";
import {
  LEFT_NAV_LINKS,
  MEGA_MENU_COLUMNS,
  MEGA_MENU_PROMO,
  RIGHT_NAV_LINKS,
} from "@/lib/constants/navigation";
import { cx } from "@/utils/cx";
import { useDismissOnOutsidePress } from "@/utils/use-dismiss-on-outside-press";

/**
 * Floating Mega Navbar with centered Alie logo, smooth whole-navbar drop-down/drop-up
 * mega menu animation, circular flag currency selector, account, and cart.
 */
export function Navbar({ cartCount = 0 }) {
  const pathname = usePathname();
  const { countryId, currency, setCountry } = useCurrency();

  const [megaOpen, setMegaOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const currencyFade = useScrollFade();

  const navContainerRef = useRef(null);
  const currencyRef = useRef(null);

  const closeCurrency = useCallback(() => {
    setCurrencyOpen(false);
    currencyFade.reset();
  }, [currencyFade]);

  const closeAllMenus = useCallback(() => {
    setMegaOpen(false);
    setCurrencyOpen(false);
    setMobileOpen(false);
    currencyFade.reset();
  }, [currencyFade]);

  const navRefs = useMemo(() => [navContainerRef], []);
  const currencyRefs = useMemo(() => [currencyRef], []);

  useDismissOnOutsidePress(megaOpen || mobileOpen, closeAllMenus, navRefs);
  useDismissOnOutsidePress(currencyOpen, closeCurrency, currencyRefs);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeAllMenus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeAllMenus]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="fixed top-3.5 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div
        ref={navContainerRef}
        className="mx-auto max-w-7xl pointer-events-auto"
      >
        <nav
          aria-label="Primary navigation"
          className={cx(
            "relative overflow-visible rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "backdrop-blur-xl shadow-floating-nav",
            scrolled || megaOpen || mobileOpen
              ? "bg-white/95 border-ocean-950/15"
              : "bg-white/88 border-white/75"
          )}
        >
          {/* Top Bar Row: Left Links | Centered Logo | Right Controls */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center px-4 py-2.5 sm:px-6">
            {/* Left: Desktop Links + Mobile Menu Trigger */}
            <div className="flex items-center gap-1 justify-start">
              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => {
                  setMobileOpen((prev) => !prev);
                  setCurrencyOpen(false);
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-ocean-950 transition-colors hover:bg-ocean-950/5 lg:hidden cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400"
              >
                {mobileOpen ? (
                  <RiCloseLine size={20} aria-hidden="true" />
                ) : (
                  <RiMenuLine size={20} aria-hidden="true" />
                )}
              </button>

              <ul className="hidden lg:flex items-center gap-5">
                {LEFT_NAV_LINKS.map((item) => {
                  if (item.hasMegaMenu) {
                    const active = isActive(item.href) || megaOpen;
                    return (
                      <li key={item.label}>
                        <button
                          type="button"
                          aria-expanded={megaOpen}
                          aria-controls="surfboards-mega-menu"
                          onClick={() => {
                            setMegaOpen((prev) => !prev);
                            setCurrencyOpen(false);
                          }}
                          className={cx(
                            "relative inline-flex items-center gap-1 py-2 font-display text-[15px] tracking-[0.07em] uppercase transition-colors cursor-pointer",
                            "outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400 rounded-sm",
                            active
                              ? "text-ocean-950"
                              : "text-ocean-950/80 hover:text-ocean-950"
                          )}
                        >
                          <span>{item.label}</span>
                          <RiArrowDownSLine
                            size={16}
                            aria-hidden="true"
                            className={cx(
                              "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                              megaOpen && "rotate-180"
                            )}
                          />
                          <span
                            aria-hidden="true"
                            className={cx(
                              "absolute inset-x-0 bottom-0.5 h-[2px] bg-ocean-950 transition-transform duration-300 origin-left",
                              megaOpen || isActive(item.href)
                                ? "scale-x-100"
                                : "scale-x-0"
                            )}
                          />
                        </button>
                      </li>
                    );
                  }

                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeAllMenus}
                        className={cx(
                          "relative inline-flex items-center py-2 font-display text-[15px] tracking-[0.07em] uppercase transition-colors",
                          "outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400 rounded-sm",
                          active
                            ? "text-ocean-950"
                            : "text-ocean-950/80 hover:text-ocean-950"
                        )}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={cx(
                            "absolute inset-x-0 bottom-0.5 h-[2px] bg-ocean-950 transition-transform duration-300 origin-left",
                            active ? "scale-x-100" : "scale-x-0"
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Center: Company Logo from public/images/branding/ */}
            <Link
              href="/"
              onClick={closeAllMenus}
              className="flex items-center justify-center gap-2 rounded-xl px-2 py-0.5 outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400"
              aria-label="Alie Surfboards Home"
            >
              <Image
                src="/images/branding/alie-logo.png"
                alt="Alie Surfboards"
                width={52}
                height={52}
                priority
                className="h-9 w-auto sm:h-10 object-contain"
              />
              <span className="hidden sm:inline-block font-display text-lg tracking-[0.08em] uppercase text-ocean-950">
                ALIE
              </span>
            </Link>

            {/* Right: Contact Link, Circular Flag Currency Selector, Account, Cart */}
            <div className="flex items-center justify-end gap-2 sm:gap-3.5">
              {RIGHT_NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAllMenus}
                    className={cx(
                      "hidden lg:inline-flex relative items-center py-2 me-1 font-display text-[15px] tracking-[0.07em] uppercase transition-colors",
                      "outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400 rounded-sm",
                      active
                        ? "text-ocean-950"
                        : "text-ocean-950/80 hover:text-ocean-950"
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={cx(
                        "absolute inset-x-0 bottom-0.5 h-[2px] bg-ocean-950 transition-transform duration-300 origin-left",
                        active ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </Link>
                );
              })}

              {/* Circular Flag Country Currency Selector */}
              <div ref={currencyRef} className="relative">
                <button
                  type="button"
                  aria-expanded={currencyOpen}
                  aria-haspopup="listbox"
                  aria-label={`Select country currency, current ${currency.country} (${currency.code})`}
                  onClick={() => {
                    setCurrencyOpen((prev) => !prev);
                    setMegaOpen(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl px-1.5 py-1.5 transition-colors hover:bg-ocean-950/5 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400"
                >
                  <CountryFlag
                    countryId={currency.id}
                    label={currency.country}
                    size={22}
                  />
                  <RiArrowDownSLine
                    size={15}
                    aria-hidden="true"
                    className={cx(
                      "text-ocean-950 transition-transform duration-200",
                      currencyOpen && "rotate-180"
                    )}
                  />
                </button>

                {currencyOpen ? (
                  <div className="absolute end-0 top-full mt-3 w-64 overflow-hidden rounded-2xl border border-ocean-950/10 bg-white shadow-xl z-50">
                    <div className="relative">
                      <div
                        role="listbox"
                        aria-label="Country and currency selector"
                        onScroll={currencyFade.onScroll}
                        className="max-h-72 overflow-y-auto p-1.5"
                      >
                        {COUNTRY_CURRENCIES.map((option) => {
                          const selected = option.id === countryId;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              role="option"
                              aria-selected={selected}
                              onClick={() => {
                                setCountry(option.id);
                                closeCurrency();
                              }}
                              className={cx(
                                "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start font-sans text-sm transition-colors cursor-pointer",
                                selected
                                  ? "bg-ocean-950 text-white font-medium"
                                  : "text-ocean-950 hover:bg-slate-100"
                              )}
                            >
                              <CountryFlag
                                countryId={option.id}
                                label={option.country}
                                size={20}
                              />
                              <span className="truncate">
                                {option.country} ({option.code} {option.symbol})
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <ScrollFade
                        progress={currencyFade.progress}
                        surfaceClassName="from-white"
                      />
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Account Link */}
              <Link
                href="/login"
                onClick={closeAllMenus}
                aria-label="Account"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-ocean-950 transition-colors hover:bg-ocean-950/5 hover:text-ocean-700 outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400"
              >
                <RiUser3Line size={20} aria-hidden="true" />
              </Link>

              {/* Cart Link with Counter */}
              <Link
                href="/cart"
                onClick={closeAllMenus}
                aria-label={`Shopping cart with ${cartCount} items`}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl text-ocean-950 transition-colors hover:bg-ocean-950/5 outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400"
              >
                <RiShoppingBag3Line size={20} aria-hidden="true" />
                <Counter
                  color="primary"
                  className="absolute -top-0.5 -end-0.5 min-w-[18px] h-[18px] bg-surf-teal-500 text-white rounded-full px-1 py-0 text-[10px] font-bold ring-2 ring-white"
                >
                  {cartCount}
                </Counter>
              </Link>
            </div>
          </div>

          {/* Whole-Navbar Animated Mega Menu Panel (Desktop) */}
          <div
            id="surfboards-mega-menu"
            aria-hidden={!megaOpen}
            className={cx(
              "hidden lg:grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]",
              megaOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0 pointer-events-none"
            )}
          >
            <div className="overflow-hidden">
              <div
                className={cx(
                  "border-t border-ocean-950/10 grid grid-cols-4 divide-x divide-ocean-950/10 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  megaOpen ? "translate-y-0" : "-translate-y-3"
                )}
              >
                {MEGA_MENU_COLUMNS.map((col, idx) => (
                  <div
                    key={col.title}
                    style={{ transitionDelay: megaOpen ? `${idx * 45}ms` : "0ms" }}
                    className={cx(
                      "px-6 py-7 transition-all duration-300",
                      megaOpen
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-2"
                    )}
                  >
                    <Link
                      href={col.href}
                      onClick={closeAllMenus}
                      tabIndex={megaOpen ? 0 : -1}
                      className="font-display text-sm tracking-[0.1em] uppercase text-ocean-950 hover:text-ocean-700 transition-colors"
                    >
                      {col.title}
                    </Link>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {col.items.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={closeAllMenus}
                            tabIndex={megaOpen ? 0 : -1}
                            className="group inline-flex items-center gap-2 font-sans text-sm text-ocean-950/80 hover:text-ocean-700 transition-colors"
                          >
                            <span className="group-hover:translate-x-0.5 transition-transform duration-150">
                              {link.label}
                            </span>
                            {link.badge ? (
                              <SurfBadge
                                variant={
                                  link.badge === "NEW" ? "new" : "bestseller"
                                }
                              >
                                {link.badge}
                              </SurfBadge>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Right Column: Editorial Surf Promo Card */}
                <div
                  style={{ transitionDelay: megaOpen ? "135ms" : "0ms" }}
                  className={cx(
                    "relative min-h-[260px] overflow-hidden rounded-br-2xl transition-all duration-300",
                    megaOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-2"
                  )}
                >
                  <Image
                    src={MEGA_MENU_PROMO.imageSrc}
                    alt={MEGA_MENU_PROMO.imageAlt}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/85 via-ocean-950/45 to-ocean-950/25" />
                  <div className="relative z-10 flex h-full flex-col items-center justify-end p-6 text-center">
                    <p className="font-display text-lg leading-snug tracking-wide uppercase text-white">
                      {MEGA_MENU_PROMO.headline}
                    </p>
                    <SurfButton
                      href={MEGA_MENU_PROMO.ctaHref}
                      variant="teal"
                      size="sm"
                      onClick={closeAllMenus}
                      tabIndex={megaOpen ? 0 : -1}
                      className="mt-4"
                    >
                      {MEGA_MENU_PROMO.ctaLabel}
                    </SurfButton>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Whole-Navbar Animated Mobile Drawer */}
          <div
            aria-hidden={!mobileOpen}
            className={cx(
              "grid lg:hidden transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              mobileOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0 pointer-events-none"
            )}
          >
            <div className="overflow-hidden">
              <div className="border-t border-ocean-950/10 p-4 flex flex-col gap-1">
                <p className="px-3 pt-1 pb-1 font-sans text-xs font-semibold uppercase tracking-widest text-text-secondary">
                  Surfboards
                </p>
                <Link
                  href="/surfboards/foam"
                  onClick={closeAllMenus}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="rounded-xl px-3 py-2 font-display text-base tracking-[0.06em] uppercase text-ocean-950 hover:bg-slate-100"
                >
                  Foam Surfboards
                </Link>
                <Link
                  href="/surfboards/wooden"
                  onClick={closeAllMenus}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="rounded-xl px-3 py-2 font-display text-base tracking-[0.06em] uppercase text-ocean-950 hover:bg-slate-100"
                >
                  Wooden Surfboards
                </Link>
                <Link
                  href="/surfboards"
                  onClick={closeAllMenus}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="rounded-xl px-3 py-2 font-display text-base tracking-[0.06em] uppercase text-ocean-950 hover:bg-slate-100"
                >
                  All Surfboards
                </Link>

                <div className="my-2 h-px bg-ocean-950/10" />

                {[...LEFT_NAV_LINKS.slice(1), ...RIGHT_NAV_LINKS].map(
                  (item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAllMenus}
                      tabIndex={mobileOpen ? 0 : -1}
                      className={cx(
                        "rounded-xl px-3 py-2 font-display text-base tracking-[0.06em] uppercase",
                        isActive(item.href)
                          ? "bg-ocean-950 text-white"
                          : "text-ocean-950 hover:bg-slate-100"
                      )}
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
