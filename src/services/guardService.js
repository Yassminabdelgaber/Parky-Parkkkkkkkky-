import { apiRequest, isApiBaseConfigured } from "./apiClient.js";

const GUARD_ENDPOINT = (import.meta.env.VITE_API_GUARD_REQUEST_PATH || "").trim();

export function isGuardServiceConfigured() {
  return isApiBaseConfigured() && Boolean(GUARD_ENDPOINT);
}

// Set VITE_API_BASE_URL and VITE_API_GUARD_REQUEST_PATH after the backend team confirms the endpoint.
export function submitGuardAccountRequest(payload, options) {
  if (!GUARD_ENDPOINT) {
    throw new Error("Guard account request endpoint is not configured yet.");
  }
  return apiRequest(GUARD_ENDPOINT, { method: "POST", body: payload, ...options });
}
