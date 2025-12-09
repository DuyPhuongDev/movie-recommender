/**
 * API Client
 * Centralized API client for making HTTP requests using Axios
 * Handles authentication, error handling, and response parsing
 * Includes automatic token refresh interceptor
 */

import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import {
  getAccessToken,
  getRefreshToken,
  isTokenExpired,
  saveTokens,
  clearTokens,
} from "@/shared/utils/token-storage";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8083";

// Flag to prevent multiple simultaneous refresh requests
let isRefreshing = false;
let refreshPromise: Promise<{ token: string; refreshToken: string }> | null =
  null;

export interface ApiError {
  status: number;
  message: string;
  path?: string;
  timestamp?: string;
}

export interface ApiSuccessResponse<T> {
  status: number;
  message: string;
  data: T;
  timestamp: string;
  path: string;
}

export type ApiResponse<T> =
  | ApiSuccessResponse<T>
  | { status: number; message: string; error?: string };

/**
 * Refresh token callback type
 * This will be set by the auth module
 */
let refreshTokenCallback:
  | ((refreshToken: string) => Promise<{ token: string; refreshToken: string }>)
  | null = null;

/**
 * Set refresh token callback
 * This should be called during app initialization
 */
export function setRefreshTokenCallback(
  callback: (
    refreshToken: string
  ) => Promise<{ token: string; refreshToken: string }>
): void {
  refreshTokenCallback = callback;
}

/**
 * Refresh access token using refresh token
 */
async function refreshAccessToken(): Promise<string | null> {
  if (isRefreshing && refreshPromise) {
    // Wait for ongoing refresh
    try {
      const result = await refreshPromise;
      return result.token;
    } catch {
      return null;
    }
  }

  const refreshToken = getRefreshToken();
  if (!refreshToken || !refreshTokenCallback) {
    return null;
  }

  isRefreshing = true;
  refreshPromise = refreshTokenCallback(refreshToken);

  try {
    const result = await refreshPromise;
    saveTokens(result.token, result.refreshToken);
    return result.token;
  } catch (error) {
    // Refresh failed, clear tokens
    clearTokens();
    throw error;
  } finally {
    isRefreshing = false;
    refreshPromise = null;
  }
}

/**
 * Create axios instance
 */
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000, // 30 seconds
});

/**
 * Request interceptor - Add auth token to requests
 */
axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Skip token check on server side
    if (typeof window === "undefined") {
      return config;
    }

    const token = getAccessToken();

    // If token exists and not expired, add it to headers
    if (token && !isTokenExpired()) {
      config.headers.Authorization = `Bearer ${token}`;
    } else if (token && isTokenExpired()) {
      // Token expired, try to refresh
      try {
        const newToken = await refreshAccessToken();
        if (newToken) {
          config.headers.Authorization = `Bearer ${newToken}`;
        }
      } catch {
        // Refresh failed, will be handled by response interceptor
      }
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor - Handle 401 errors and token refresh
 */
axiosInstance.interceptors.response.use(
  (response) => {
    // Return response data directly (axios wraps it in data property)
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Handle 401 Unauthorized - token expired or invalid
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Try to refresh token
        const newToken = await refreshAccessToken();

        if (newToken && originalRequest.headers) {
          // Retry request with new token
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axiosInstance(originalRequest);
        } else {
          // Refresh failed, clear tokens and throw error
          clearTokens();
          const apiError: ApiError = {
            status: 401,
            message: "Authentication failed. Please login again.",
            path: originalRequest.url || "",
          };
          throw apiError;
        }
      } catch (refreshError) {
        // Refresh failed, clear tokens
        clearTokens();
        const apiError: ApiError = {
          status: 401,
          message: "Authentication failed. Please login again.",
          path: originalRequest.url || "",
        };
        throw apiError;
      }
    }

    // Handle other errors
    if (error.response) {
      // Server responded with error status
      const responseData = error.response.data as
        | { message?: string; path?: string; timestamp?: string }
        | undefined;

      const apiError: ApiError = {
        status: error.response.status,
        message: responseData?.message || error.message || "An error occurred",
        path: responseData?.path || error.config?.url || "",
        timestamp: responseData?.timestamp,
      };
      throw apiError;
    } else if (error.request) {
      // Request was made but no response received
      const apiError: ApiError = {
        status: 500,
        message: "Network error. Please check your connection.",
        path: error.config?.url || "",
      };
      throw apiError;
    } else {
      // Error setting up request
      const apiError: ApiError = {
        status: 500,
        message: error.message || "An unexpected error occurred",
        path: error.config?.url || "",
      };
      throw apiError;
    }
  }
);

/**
 * Transform axios response to ApiSuccessResponse format
 */
function transformResponse<T>(response: any): ApiSuccessResponse<T> {
  // If response already has the expected format, return it
  if (response.data && typeof response.data === "object") {
    // Check if it's already in ApiSuccessResponse format
    if (
      "status" in response.data &&
      "message" in response.data &&
      "data" in response.data
    ) {
      return response.data as ApiSuccessResponse<T>;
    }
    // If data is directly the response, wrap it
    return {
      status: response.status || 200,
      message: response.statusText || "Success",
      data: response.data as T,
      timestamp: new Date().toISOString(),
      path: response.config?.url || "",
    };
  }

  // Fallback: wrap the response
  return {
    status: response.status || 200,
    message: response.statusText || "Success",
    data: response.data as T,
    timestamp: new Date().toISOString(),
    path: response.config?.url || "",
  };
}

/**
 * GET request
 */
export async function apiGet<T>(
  endpoint: string,
  params?: Record<string, string | number>,
  options?: AxiosRequestConfig
): Promise<ApiSuccessResponse<T>> {
  const response = await axiosInstance.get(endpoint, {
    ...options,
    params,
  });
  return transformResponse<T>(response);
}

/**
 * POST request
 */
export async function apiPost<T>(
  endpoint: string,
  body?: unknown,
  params?: Record<string, string | number>,
  options?: AxiosRequestConfig
): Promise<ApiSuccessResponse<T>> {
  const response = await axiosInstance.post(endpoint, body, {
    ...options,
    params,
  });
  return transformResponse<T>(response);
}

/**
 * PUT request
 */
export async function apiPut<T>(
  endpoint: string,
  body?: unknown,
  params?: Record<string, string | number>,
  options?: AxiosRequestConfig
): Promise<ApiSuccessResponse<T>> {
  const response = await axiosInstance.put(endpoint, body, {
    ...options,
    params,
  });
  return transformResponse<T>(response);
}

/**
 * PATCH request
 */
export async function apiPatch<T>(
  endpoint: string,
  body?: unknown,
  params?: Record<string, string | number>,
  options?: AxiosRequestConfig
): Promise<ApiSuccessResponse<T>> {
  const response = await axiosInstance.patch(endpoint, body, {
    ...options,
    params,
  });
  return transformResponse<T>(response);
}

/**
 * DELETE request
 */
export async function apiDelete<T>(
  endpoint: string,
  params?: Record<string, string | number>,
  options?: AxiosRequestConfig
): Promise<ApiSuccessResponse<T>> {
  const response = await axiosInstance.delete(endpoint, {
    ...options,
    params,
  });
  return transformResponse<T>(response);
}

/**
 * Export axios instance for advanced usage
 */
export { axiosInstance };
