/**
 * File chứa các TypeScript types và interfaces cho toàn bộ dự án
 * Đặt tên types theo convention: PascalCase
 */

// Example: User type
export interface User {
  id: string;
  username: string;
  name: string;
}

// Movie type
export interface Movie {
  id: string;
  title: string;
  description: string;
  director: string;
  actors: string[];
  genre: string;
  rating: number;
  duration: string;
  releaseDate: Date;
  imageUrl: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
