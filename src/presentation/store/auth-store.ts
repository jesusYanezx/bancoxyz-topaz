import { create } from 'zustand';

import type { AuthSession } from '@/domain/entities/AuthSession';
import type { User } from '@/domain/entities/User';

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthState {
  user: User | null;
  status: AuthStatus;
  sessionExpired: boolean;
  setSession: (session: AuthSession) => void;
  clearSession: () => void;
  expireSession: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  status: 'loading',
  sessionExpired: false,
  setSession: (session) =>
    set({ user: session.user, status: 'authenticated', sessionExpired: false }),
  clearSession: () => set({ user: null, status: 'unauthenticated', sessionExpired: false }),
  expireSession: () => set({ user: null, status: 'unauthenticated', sessionExpired: true }),
}));
