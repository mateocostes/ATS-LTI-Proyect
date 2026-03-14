/** Mirrors the backend User domain entity. */
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface CreateUserPayload {
  name: string;
  email: string;
}

/** Generic API response envelope used by all backend endpoints. */
export interface ApiResponse<T> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
}

export interface HealthResponse {
  status: 'ok';
  timestamp: string;
  uptime: number;
}
