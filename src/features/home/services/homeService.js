import { apiFetch } from "@/lib/api/client";
import { HOME_FALLBACK_DATA } from "@/features/home/data/homeFallbackData";

/**
 * Fetches storefront home page payload from Spring Boot when available,
 * falling back to structured placeholder data during frontend-only development.
 */
export async function getHomePageData() {
  const remoteData = await apiFetch("/api/v1/storefront/home", {
    next: { revalidate: 300 },
  });

  if (!remoteData) {
    return HOME_FALLBACK_DATA;
  }

  return {
    ...HOME_FALLBACK_DATA,
    ...remoteData,
  };
}
