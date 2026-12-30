import { apiRequest, isApiBaseConfigured } from "./apiClient.js";

const PARTNER_ENDPOINT = (import.meta.env.VITE_API_PARTNER_REQUEST_PATH || "").trim();

export function isPartnerServiceConfigured() {
  return isApiBaseConfigured() && Boolean(PARTNER_ENDPOINT);
}

// Set VITE_API_BASE_URL and VITE_API_PARTNER_REQUEST_PATH after the backend team confirms the endpoint.
export function submitPartnerRequest(payload, options) {
  if (!PARTNER_ENDPOINT) {
    throw new Error("Partner request endpoint is not configured yet.");
  }
  return apiRequest(PARTNER_ENDPOINT, { method: "POST", body: payload, ...options });
}
