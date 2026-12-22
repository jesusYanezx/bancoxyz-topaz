import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect } from 'react';

import { container } from '@/di/container';
import { useAuthStore } from '@/presentation/store/auth-store';

export function useSessionBootstrap() {
  const status = useAuthStore((state) => state.status);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);
  const queryClient = useQueryClient();

  useEffect(() => {
    let active = true;

    container.restoreSession
      .execute()
      .then((token) => {
        if (!active) return;
        if (token) {
          setSession(token);
        } else {
          clearSession();
        }
      })
      .catch(() => {
        if (active) clearSession();
      });

    const unsubscribe = container.sessionRepository.onSessionExpired(() => {
      queryClient.clear();
      clearSession();
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [setSession, clearSession, queryClient]);

  return { isReady: status !== 'loading', isAuthenticated: status === 'authenticated' };
}

export function useLogout() {
  const clearSession = useAuthStore((state) => state.clearSession);
  const queryClient = useQueryClient();

  return useCallback(async () => {
    await container.logout.execute();
    queryClient.clear();
    clearSession();
  }, [clearSession, queryClient]);
}
