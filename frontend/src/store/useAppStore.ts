import { create } from 'zustand';

/**
 * Global application store via Zustand.
 * Keep server state in React Query; this store is for pure UI/client state.
 */
interface AppState {
  /** Whether the global loading overlay is visible. */
  isGlobalLoading: boolean;
  /** Global notification message shown at the top of the screen. */
  notification: { type: 'success' | 'error' | 'info'; message: string } | null;

  setGlobalLoading: (loading: boolean) => void;
  setNotification: (notification: AppState['notification']) => void;
  clearNotification: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isGlobalLoading: false,
  notification: null,

  setGlobalLoading: (isGlobalLoading) => set({ isGlobalLoading }),
  setNotification: (notification) => set({ notification }),
  clearNotification: () => set({ notification: null }),
}));
