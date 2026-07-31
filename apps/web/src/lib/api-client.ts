import { supabase } from "./supabase";

export type ApiServiceTarget = "core" | "ai";

export interface RequestOptions extends RequestInit {
  service?: ApiServiceTarget;
  params?: Record<string, string | number | boolean | undefined | null>;
}

export class ApiError extends Error {
  status: number;
  data: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

const DEFAULT_CORE_API_URL = "http://localhost:4000/api";
const DEFAULT_AI_API_URL = "http://localhost:4001/api";

function normalizeUrl(baseUrl: string, path: string, params?: RequestOptions["params"]): string {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  let cleanPath = path.startsWith("/") ? path : `/${path}`;

  // Avoid duplicating /api if baseUrl already ends with /api and path starts with /api/
  if (cleanBase.endsWith("/api") && cleanPath.startsWith("/api/")) {
    cleanPath = cleanPath.substring(4);
  }

  let fullUrl = `${cleanBase}${cleanPath}`;

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      fullUrl += `${fullUrl.includes("?") ? "&" : "?"}${queryString}`;
    }
  }

  return fullUrl;
}

async function getAuthToken(): Promise<string | null> {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      console.warn("[apiClient] Error fetching session token:", error.message);
      return null;
    }
    return data.session?.access_token || null;
  } catch (err) {
    console.warn("[apiClient] Exception fetching session token:", err);
    return null;
  }
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { service = "core", params, headers: customHeaders, ...restOptions } = options;

  const baseUrl =
    service === "ai"
      ? process.env.NEXT_PUBLIC_AI_URL || DEFAULT_AI_API_URL
      : process.env.NEXT_PUBLIC_API_URL || DEFAULT_CORE_API_URL;

  const url = normalizeUrl(baseUrl, path, params);

  const token = await getAuthToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(customHeaders as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...restOptions,
      headers,
    });

    if (!response.ok) {
      let errorData: any = null;
      try {
        errorData = await response.json();
      } catch {
        errorData = { message: response.statusText || `HTTP ${response.status}` };
      }

      const errorMessage =
        errorData?.message || errorData?.error || `Request failed with status ${response.status}`;

      throw new ApiError(errorMessage, response.status, errorData);
    }

    // Handle empty 204 No Content response
    if (response.status === 204) {
      return {} as T;
    }

    const data = await response.json();
    return data as T;
  } catch (error: any) {
    if (error instanceof ApiError) {
      throw error;
    }

    console.error(`[apiClient] Connection/Network Exception for ${url}:`, error);
    throw new ApiError(
      error?.message || "Network error occurred while contacting the server",
      0,
      error
    );
  }
}

export const apiClient = {
  request,

  get: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "GET" }),

  post: <T>(path: string, body?: any, options?: RequestOptions) =>
    request<T>(path, {
      ...options,
      method: "POST",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),

  put: <T>(path: string, body?: any, options?: RequestOptions) =>
    request<T>(path, {
      ...options,
      method: "PUT",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),

  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "DELETE" }),
};

export default apiClient;
