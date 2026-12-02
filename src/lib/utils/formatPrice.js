import {
  CURRENCIES_BY_COUNTRY,
  DEFAULT_COUNTRY,
} from "@/lib/constants/currencies";

/**
 * Format a product price in the active country currency.
 * Accepts either explicit prices ({ priceInr, priceUsd }) or a numeric INR base price.
 */
export function formatPrice(amountOrPrices, countryId = DEFAULT_COUNTRY) {
  const entry =
    CURRENCIES_BY_COUNTRY[countryId] ?? CURRENCIES_BY_COUNTRY[DEFAULT_COUNTRY];

  let numericAmount = 0;
  if (typeof amountOrPrices === "number") {
    numericAmount = Math.round(amountOrPrices * entry.rateFromInr);
  } else if (amountOrPrices && typeof amountOrPrices === "object") {
    if (entry.code === "USD" && typeof amountOrPrices.priceUsd === "number") {
      numericAmount = amountOrPrices.priceUsd;
    } else if (
      entry.code === "INR" &&
      typeof amountOrPrices.priceInr === "number"
    ) {
      numericAmount = amountOrPrices.priceInr;
    } else {
      numericAmount = Math.round(
        (amountOrPrices.priceInr ?? 0) * entry.rateFromInr
      );
    }
  }

  return new Intl.NumberFormat(entry.locale, {
    style: "currency",
    currency: entry.code,
    maximumFractionDigits: 0,
  }).format(numericAmount);
}
