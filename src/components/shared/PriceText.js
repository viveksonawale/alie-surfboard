"use client";

import { useCurrency } from "@/hooks/useCurrency";

/**
 * Renders a currency-formatted price synced with the active country selector.
 */
export function PriceText({ priceInr, priceUsd, className }) {
  const { format } = useCurrency();
  return <span className={className}>{format({ priceInr, priceUsd })}</span>;
}
