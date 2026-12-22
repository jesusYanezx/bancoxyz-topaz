import { useMutation } from '@tanstack/react-query';

import { container } from '@/di/container';
import type { AuthSession } from '@/domain/entities/AuthSession';
import type { Credentials } from '@/domain/entities/Credentials';
import { AppError, isAppError } from '@/domain/errors/AppError';
import { useAuthStore } from '@/presentation/store/auth-store';

const toAppError = (error: unknown): AppError =>
  isAppError(error) ? error : new AppError('UNKNOWN', 'Ocurrió un error inesperado.');

export function useLogin() {
  const setSession = useAuthStore((state) => state.setSession);

  const mutation = useMutation<AuthSession, AppError, Credentials>({
    mutationFn: async (credentials) => {
      try {
        return await container.login.execute(credentials);
      } catch (error) {
        throw toAppError(error);
      }
    },
    onSuccess: setSession,
  });

  return {
    login: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
    reset: mutation.reset,
  };
}
