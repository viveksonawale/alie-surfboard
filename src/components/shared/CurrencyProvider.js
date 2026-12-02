"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  CURRENCIES_BY_COUNTRY,
  DEFAULT_COUNTRY,
} from "@/lib/constants/currencies";
import { formatPrice } from "@/lib/utils/formatPrice";

const STORAGE_KEY = "alie-surfboards-country";
const CURRENCY_EVENT = "alie-currency-change";

const CurrencyContext = createContext(null);

function subscribeCurrency(callback) {
  const handleStorage = (event) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(CURRENCY_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CURRENCY_EVENT, callback);
  };
}

function getCountrySnapshot() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved && CURRENCIES_BY_COUNTRY[saved] ? saved : DEFAULT_COUNTRY;
  } catch {
    return DEFAULT_COUNTRY;
  }
}

function getServerCountrySnapshot() {
  return DEFAULT_COUNTRY;
}

/**
 * Provides global country/currency selection across the storefront.
 */
export function CurrencyProvider({ children }) {
  const countryId = useSyncExternalStore(
    subscribeCurrency,
    getCountrySnapshot,
    getServerCountrySnapshot
  );

  const setCountry = useCallback((nextCountryId) => {
    if (!CURRENCIES_BY_COUNTRY[nextCountryId]) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextCountryId);
      window.dispatchEvent(new Event(CURRENCY_EVENT));
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  const value = useMemo(() => {
    const currency =
      CURRENCIES_BY_COUNTRY[countryId] ?? CURRENCIES_BY_COUNTRY[DEFAULT_COUNTRY];
    return {
      countryId,
      currencyCode: currency.code,
      currency,
      setCountry,
      format: (amountOrPrices) => formatPrice(amountOrPrices, countryId),
    };
  }, [countryId, setCountry]);

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrencyContext() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    const fallback = CURRENCIES_BY_COUNTRY[DEFAULT_COUNTRY];
    return {
      countryId: DEFAULT_COUNTRY,
      currencyCode: fallback.code,
      currency: fallback,
      setCountry: () => {},
      format: (amountOrPrices) => formatPrice(amountOrPrices, DEFAULT_COUNTRY),
    };
  }
  return ctx;
}
