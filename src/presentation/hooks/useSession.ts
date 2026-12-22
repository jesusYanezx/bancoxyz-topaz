import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect } from 'react';

import { container } from '@/di/container';
import { useAuthStore } from '@/presentation/store/auth-store';

export function useSessionBootstrap() {
  const status = useAuthStore((state) => state.status);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);
  const expireSession = useAuthStore((state) => state.expireSession);
  const queryClient = useQueryClient();

  useEffect(() => {
    let active = true;

    container.restoreSession
      .execute()
      .then((session) => {
        if (!active) return;
        if (session) {
          setSession(session);
        } else {
          clearSession();
        }
      })
      .catch(() => {
        if (active) clearSession();
      });

    const unsubscribe = container.sessionRepository.onSessionExpired(() => {
      queryClient.clear();
      expireSession();
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [setSession, clearSession, expireSession, queryClient]);

  return { isReady: status !== 'loading', isAuthenticated: status === 'authenticated' };
}

export function useLogout() {
  const clearSession = useAuthStore((state) => state.clearSession);
  const queryClient = useQueryClient();

  return useCallback(async () => {
    await container.logout.execute().catch(() => undefined);
    queryClient.clear();
    clearSession();
  }, [clearSession, queryClient]);
}
