export const COUNTRY_CURRENCIES = [
  { id: "IN", country: "India", code: "INR", symbol: "₹", locale: "en-IN", rateFromInr: 1 },
  { id: "AU", country: "Australia", code: "AUD", symbol: "$", locale: "en-AU", rateFromInr: 0.018 },
  { id: "BR", country: "Brazil", code: "BRL", symbol: "R$", locale: "pt-BR", rateFromInr: 0.068 },
  { id: "CA", country: "Canada", code: "CAD", symbol: "$", locale: "en-CA", rateFromInr: 0.016 },
  { id: "FR", country: "France", code: "EUR", symbol: "€", locale: "fr-FR", rateFromInr: 0.011 },
  { id: "DE", country: "Germany", code: "EUR", symbol: "€", locale: "de-DE", rateFromInr: 0.011 },
  { id: "ID", country: "Indonesia", code: "IDR", symbol: "Rp", locale: "id-ID", rateFromInr: 188 },
  { id: "JP", country: "Japan", code: "JPY", symbol: "¥", locale: "ja-JP", rateFromInr: 1.82 },
  { id: "MV", country: "Maldives", code: "MVR", symbol: "Rf", locale: "en-US", rateFromInr: 0.18 },
  { id: "NZ", country: "New Zealand", code: "NZD", symbol: "$", locale: "en-NZ", rateFromInr: 0.02 },
  { id: "PT", country: "Portugal", code: "EUR", symbol: "€", locale: "pt-PT", rateFromInr: 0.011 },
  { id: "ZA", country: "South Africa", code: "ZAR", symbol: "R", locale: "en-ZA", rateFromInr: 0.21 },
  { id: "ES", country: "Spain", code: "EUR", symbol: "€", locale: "es-ES", rateFromInr: 0.011 },
  { id: "LK", country: "Sri Lanka", code: "LKR", symbol: "Rs", locale: "en-LK", rateFromInr: 3.55 },
  { id: "AE", country: "UAE", code: "AED", symbol: "د.إ", locale: "en-AE", rateFromInr: 0.044 },
  { id: "GB", country: "United Kingdom", code: "GBP", symbol: "£", locale: "en-GB", rateFromInr: 0.0094 },
  { id: "US", country: "United States", code: "USD", symbol: "$", locale: "en-US", rateFromInr: 0.012 },
];

export const CURRENCIES_BY_COUNTRY = Object.fromEntries(
  COUNTRY_CURRENCIES.map((item) => [item.id, item])
);

export const DEFAULT_COUNTRY = "IN";
export const DEFAULT_CURRENCY = "INR";
