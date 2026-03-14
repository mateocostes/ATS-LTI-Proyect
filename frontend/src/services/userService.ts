import { axiosClient } from '../api/axiosClient';
import type { ApiResponse, CreateUserPayload, HealthResponse, User } from '../types';

/**
 * User service — all API calls related to users.
 * React Query hooks consume this service.
 */
export const userService = {
  async getHealth(): Promise<HealthResponse> {
    const { data } = await axiosClient.get<HealthResponse>('/health');
    return data;
  },

  async getUsers(): Promise<User[]> {
    const { data } = await axiosClient.get<ApiResponse<User[]>>('/users');
    return data.data ?? [];
  },

  async createUser(payload: CreateUserPayload): Promise<User> {
    const { data } = await axiosClient.post<ApiResponse<User>>('/users', payload);
    if (!data.data) throw new Error('Empty response from server');
    return data.data;
  },
};
