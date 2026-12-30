import { ApiError } from "./api-error";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL?.trim() || "https://backend-gtech-ned1.onrender.com/api/v1"
).replace(/\/+$/, "");

export const TOKEN_STORAGE_KEYS = {
  access: "gtech_admin_access_token",
  refresh: "gtech_admin_refresh_token",
} as const;

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiEnvelope<T> {
  data: T;
  meta?: PaginationMeta | null;
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  auth?: boolean;
  skipRefresh?: boolean;
}

export function getStoredAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEYS.access);
  } catch {
    return null;
  }
}

export function getStoredRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEYS.refresh);
  } catch {
    return null;
  }
}

export function storeTokens(access: string, refresh: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TOKEN_STORAGE_KEYS.access, access);
    window.localStorage.setItem(TOKEN_STORAGE_KEYS.refresh, refresh);
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function clearStoredTokens(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEYS.access);
    window.localStorage.removeItem(TOKEN_STORAGE_KEYS.refresh);
  } catch {
    // Ignore storage access errors
  }
}

type UnauthorizedListener = () => void;
const unauthorizedListeners = new Set<UnauthorizedListener>();

export function onUnauthorized(listener: UnauthorizedListener): () => void {
  unauthorizedListeners.add(listener);
  return () => {
    unauthorizedListeners.delete(listener);
  };
}

function notifyUnauthorized(): void {
  clearStoredTokens();
  unauthorizedListeners.forEach((listener) => listener());
}

let refreshPromise: Promise<string | null> | null = null;

async function tryRefreshAccessToken(): Promise<string | null> {
  const refreshToken = getStoredRefreshToken();
  if (!refreshToken) return null;

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken }),
        });
        if (!res.ok) return null;
        const json: unknown = await res.json();
        const tokens = extractTokens(json);
        if (!tokens) return null;
        storeTokens(tokens.access, tokens.refresh);
        return tokens.access;
      } catch {
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

function extractTokens(
  payload: unknown,
): { access: string; refresh: string } | null {
  if (!payload || typeof payload !== "object") return null;
  const obj = payload as Record<string, unknown>;
  const tokenBlock =
    (obj.token as Record<string, unknown> | undefined) ??
    ((obj.data as Record<string, unknown> | undefined)?.token as
      | Record<string, unknown>
      | undefined);
  if (
    tokenBlock &&
    typeof tokenBlock.access === "string" &&
    typeof tokenBlock.refresh === "string"
  ) {
    return { access: tokenBlock.access, refresh: tokenBlock.refresh };
  }
  return null;
}

function buildUrl(
  path: string,
  query?: Record<string, string | number | boolean | undefined | null>,
): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }
  return url.toString();
}

function parseErrorPayload(
  payload: unknown,
  status: number,
  fallbackStatusText: string,
): ApiError {
  if (payload && typeof payload === "object") {
    const obj = payload as Record<string, unknown>;
    const nestedError = obj.error as Record<string, unknown> | undefined;
    if (nestedError && typeof nestedError === "object") {
      const rawMessage = nestedError.message;
      const message = Array.isArray(rawMessage)
        ? rawMessage.join(", ")
        : typeof rawMessage === "string"
          ? rawMessage
          : fallbackStatusText || `Request failed (${status})`;
      const code =
        typeof nestedError.code === "string" ? nestedError.code : "API_ERROR";
      return new ApiError(message, status, code, nestedError);
    }

    const rawMessage = obj.message;
    const message = Array.isArray(rawMessage)
      ? rawMessage.join(", ")
      : typeof rawMessage === "string"
        ? rawMessage
        : fallbackStatusText || `Request failed (${status})`;
    return new ApiError(message, status, "API_ERROR", obj);
  }

  return new ApiError(
    fallbackStatusText || `Request failed (${status})`,
    status,
  );
}

export async function apiRequestRaw<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { body, query, auth = true, skipRefresh = false, headers, ...rest } =
    options;

  const requestHeaders = new Headers(headers);
  if (body !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }
  if (auth) {
    const token = getStoredAccessToken();
    if (token) {
      requestHeaders.set("Authorization", `Bearer ${token}`);
    }
  }

  const url = buildUrl(path, query);
  let response: Response;
  try {
    response = await fetch(url, {
      ...rest,
      headers: requestHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      "Unable to reach the backend server. Please verify the API is running.",
      0,
      "NETWORK_ERROR",
    );
  }

  if (response.status === 401 && auth && !skipRefresh) {
    const newAccessToken = await tryRefreshAccessToken();
    if (newAccessToken) {
      requestHeaders.set("Authorization", `Bearer ${newAccessToken}`);
      const retryResponse = await fetch(url, {
        ...rest,
        headers: requestHeaders,
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
      if (retryResponse.ok) {
        return parseSuccessJson<T>(retryResponse);
      }
      const retryPayload = await safeReadJson(retryResponse);
      if (retryResponse.status === 401) {
        notifyUnauthorized();
      }
      throw parseErrorPayload(
        retryPayload,
        retryResponse.status,
        retryResponse.statusText,
      );
    }
    notifyUnauthorized();
  }

  if (!response.ok) {
    const errorPayload = await safeReadJson(response);
    throw parseErrorPayload(errorPayload, response.status, response.statusText);
  }

  return parseSuccessJson<T>(response);
}

async function safeReadJson(response: Response): Promise<unknown> {
  try {
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

async function parseSuccessJson<T>(response: Response): Promise<T> {
  if (response.status === 204) {
    return undefined as T;
  }
  const json = await safeReadJson(response);
  return json as T;
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const envelope = await apiRequestRaw<ApiEnvelope<T> | T>(path, options);
  if (
    envelope &&
    typeof envelope === "object" &&
    "data" in envelope &&
    !(Array.isArray(envelope))
  ) {
    return (envelope as ApiEnvelope<T>).data;
  }
  return envelope as T;
}

export async function apiList<T>(
  path: string,
  options: RequestOptions = {},
): Promise<{ data: T[]; meta: PaginationMeta }> {
  const envelope = await apiRequestRaw<ApiEnvelope<T[]>>(path, options);
  const data = Array.isArray(envelope?.data) ? envelope.data : [];
  const meta: PaginationMeta = envelope?.meta ?? {
    page: 1,
    limit: data.length || 10,
    total: data.length,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  };
  return { data, meta };
}
