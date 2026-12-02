import { apiFetch } from "@/lib/api/client";

/**
 * Auth API client stubs for Spring Boot authentication endpoints.
 */
export async function loginWithEmail(payload) {
  const remote = await apiFetch("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (remote) {
    return remote;
  }

  return {
    ok: true,
    pendingBackend: true,
    message:
      "Credentials validated locally. Connect your Spring Boot auth API to sign in.",
  };
}

export async function registerAccount(payload) {
  const remote = await apiFetch("/api/v1/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (remote) {
    return remote;
  }

  return {
    ok: true,
    pendingBackend: true,
    message:
      "Account details validated locally. Connect your Spring Boot auth API to register.",
  };
}

export async function requestPasswordReset(payload) {
  const remote = await apiFetch("/api/v1/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (remote) {
    return remote;
  }

  return {
    ok: true,
    pendingBackend: true,
    message:
      "Reset request ready. Connect your Spring Boot auth API to send reset emails.",
  };
}
