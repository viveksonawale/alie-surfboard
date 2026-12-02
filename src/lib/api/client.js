const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

/**
 * Lightweight fetch wrapper for the Spring Boot storefront API.
 * Returns null if no API base URL is configured or the request fails,
 * allowing callers to fall back gracefully during frontend development.
 */
export async function apiFetch(path, options = {}) {
  if (!API_BASE_URL) {
    return null;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch {
    return null;
  }
}
