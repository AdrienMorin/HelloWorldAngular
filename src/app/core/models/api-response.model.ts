/**
 * Generic API error response structure
 */
export interface ApiErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  errors?: ValidationError[];
}

/**
 * Validation error detail
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Generic API success response wrapper
 */
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  success: boolean;
}
