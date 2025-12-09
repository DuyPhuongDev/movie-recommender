/**
 * Toast Utilities
 * Helper functions để hiển thị toast notifications
 * Sử dụng sonner library
 */

import { toast as sonnerToast } from "sonner";

/**
 * Show success toast
 */
export function toastSuccess(message: string, description?: string) {
  sonnerToast.success(message, {
    description,
    duration: 3000,
  });
}

/**
 * Show error toast
 */
export function toastError(message: string, description?: string) {
  sonnerToast.error(message, {
    description,
    duration: 4000,
  });
}

/**
 * Show info toast
 */
export function toastInfo(message: string, description?: string) {
  sonnerToast.info(message, {
    description,
    duration: 3000,
  });
}

/**
 * Show warning toast
 */
export function toastWarning(message: string, description?: string) {
  sonnerToast.warning(message, {
    description,
    duration: 3000,
  });
}

/**
 * Show loading toast (returns dismiss function)
 */
export function toastLoading(message: string) {
  return sonnerToast.loading(message);
}

/**
 * Show promise toast
 */
export function toastPromise<T>(
  promise: Promise<T>,
  options: {
    loading: string;
    success: string | ((data: T) => string);
    error: string | ((error: unknown) => string);
  }
) {
  return sonnerToast.promise(promise, options);
}

/**
 * Dismiss toast by ID
 */
export function toastDismiss(id?: string | number) {
  sonnerToast.dismiss(id);
}

/**
 * Default toast export (for direct use)
 */
export const toast = sonnerToast;

