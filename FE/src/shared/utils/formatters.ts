/**
 * Utility functions để format data
 */

/**
 * Format date sang định dạng dễ đọc
 * @param date - Date object hoặc string
 * @returns Formatted date string
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Format số tiền
 * @param amount - Số tiền
 * @param currency - Đơn vị tiền tệ (mặc định VND)
 * @returns Formatted currency string
 */
export function formatCurrency(amount: number, currency: string = "VND"): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: currency,
  }).format(amount);
}

/**
 * Truncate text và thêm dấu "..."
 * @param text - Text cần truncate
 * @param maxLength - Độ dài tối đa
 * @returns Truncated text
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

/**
 * Capitalize chữ cái đầu tiên
 * @param str - String cần capitalize
 * @returns Capitalized string
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

