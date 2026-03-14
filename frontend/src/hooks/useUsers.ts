import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '../services/userService';
import type { CreateUserPayload } from '../types';

/** Query key constants — centralised to avoid typos. */
export const QUERY_KEYS = {
  users: ['users'] as const,
  health: ['health'] as const,
};

/** Fetch all users. */
export function useUsers() {
  return useQuery({
    queryKey: QUERY_KEYS.users,
    queryFn: userService.getUsers,
  });
}

/** Fetch API health. */
export function useHealth() {
  return useQuery({
    queryKey: QUERY_KEYS.health,
    queryFn: userService.getHealth,
    refetchInterval: 30_000, // poll every 30 s
  });
}

/** Create a new user and invalidate the users list. */
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateUserPayload) => userService.createUser(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.users });
    },
  });
}
