import { create } from 'zustand';

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthState {
  token: string | null;
  status: AuthStatus;
  setSession: (token: string) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  token: null,
  status: 'loading',
  setSession: (token) => set({ token, status: 'authenticated' }),
  clearSession: () => set({ token: null, status: 'unauthenticated' }),
}));
