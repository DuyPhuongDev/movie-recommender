/**
 * File chứa các constants được sử dụng trong toàn bộ dự án
 * Đặt tên constants theo convention: UPPER_SNAKE_CASE
 */

// API endpoints
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

export const API_ENDPOINTS = {
  MOVIES: "/api/v1/movies",
  SHOWS: "/api/v1/shows",
  SEARCH: "/api/v1/search",
  SUBSCRIPTIONS: "/api/v1/subscriptions",
  PROFILE: "/api/v1/profile",
} as const;

// App routes
export const APP_ROUTES = {
  HOME: "/",
  MOVIES: "/movies",
  SHOWS: "/shows",
  SEARCH: "/search",
  SUBSCRIPTIONS: "/subscriptions",
  PROFILE: "/profile",
} as const;

/**
 * Get dashboard route based on user role
 */
export function getRoute(route: keyof typeof APP_ROUTES): string {
  return APP_ROUTES[route];
}

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
  REFRESH_TOKEN: "refresh_token",
  USER_INFO: "user_info",
  THEME: "theme",
} as const;

// Validation
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const;

// Export navigation
export * from "./navigation";
