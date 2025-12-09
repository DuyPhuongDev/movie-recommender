/**
 * Token Storage Utilities
 * Utilities để quản lý authentication tokens trong localStorage
 */

import { STORAGE_KEYS } from "@/shared/constants";

export interface TokenData {
  token: string;
  refreshToken: string;
  expiresAt: number; // timestamp in milliseconds
}

/**
 * Save tokens to localStorage
 */
export function saveTokens(token: string, refreshToken: string, expiresIn: number = 3600): void {
  if (typeof window === "undefined") return;
  
  const expiresAt = Date.now() + expiresIn * 1000; // expiresIn is in seconds
  
  localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
  localStorage.setItem("token_expires_at", expiresAt.toString());
}

/**
 * Get access token from storage
 */
export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
}

/**
 * Get refresh token from storage
 */
export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
}

/**
 * Check if token is expired
 */
export function isTokenExpired(): boolean {
  if (typeof window === "undefined") return true;
  
  const expiresAt = localStorage.getItem("token_expires_at");
  if (!expiresAt) return true;
  
  return Date.now() >= parseInt(expiresAt, 10);
}

/**
 * Clear all tokens from storage
 */
export function clearTokens(): void {
  if (typeof window === "undefined") return;
  
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  localStorage.removeItem("token_expires_at");
}

/**
 * Get token data
 */
export function getTokenData(): TokenData | null {
  const token = getAccessToken();
  const refreshToken = getRefreshToken();
  const expiresAt = localStorage.getItem("token_expires_at");
  
  if (!token || !refreshToken || !expiresAt) return null;
  
  return {
    token,
    refreshToken,
    expiresAt: parseInt(expiresAt, 10),
  };
}

