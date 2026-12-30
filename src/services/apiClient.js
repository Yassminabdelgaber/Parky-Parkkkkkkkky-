const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

export function isApiBaseConfigured() {
  return Boolean(API_BASE_URL);
}

export class ApiError extends Error {
  constructor(message, { status = 0, data = null } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

/** Shared JSON client. Endpoint paths are supplied by feature services after the backend contract is confirmed. */
export async function apiRequest(path, { method = "POST", body, headers = {}, signal } = {}) {
  if (!API_BASE_URL) {
    throw new ApiError("API base URL is not configured. Set VITE_API_BASE_URL in .env.local.");
  }
  if (!path || typeof path !== "string") {
    throw new ApiError("API endpoint path is not configured.");
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}/${path.replace(/^\/+/, "")}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      ...(signal ? { signal } : {}),
    });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new ApiError("Could not connect to the server.", { data: error });
  }

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : await response.text().catch(() => "");

  if (!response.ok) {
    const message =
      typeof data === "object" && data
        ? data.message || data.error || `Request failed (${response.status}).`
        : `Request failed (${response.status}).`;
    throw new ApiError(message, { status: response.status, data });
  }

  return data;
}
