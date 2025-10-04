/**
 * Standard API Response Types
 */

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError;
  timestamp: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface HealthCheckResponse {
  status: 'healthy' | 'unhealthy';
  version: string;
  environment: string;
  uptime: number;
  timestamp: string;
  checks?: {
    database?: boolean;
    cache?: boolean;
    [key: string]: boolean | undefined;
  };
}

