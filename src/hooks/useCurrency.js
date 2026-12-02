"use client";

import { useCurrencyContext } from "@/components/shared/CurrencyProvider";

export function useCurrency() {
  return useCurrencyContext();
}
