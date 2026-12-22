import { useMutation, useQueryClient } from '@tanstack/react-query';

import { QUERY_KEYS } from '@/core/constants/app';
import { container } from '@/di/container';
import type { TransferReceipt, TransferRequest } from '@/domain/entities/Transfer';
import { type AppError, ensureAppError } from '@/domain/errors/AppError';

export function useMakeTransfer() {
  const queryClient = useQueryClient();

  return useMutation<TransferReceipt, AppError, TransferRequest>({
    mutationFn: async (request) => {
      try {
        return await container.makeTransfer.execute(request);
      } catch (error) {
        throw ensureAppError(error);
      }
    },
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.balance }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.transferList }),
      ]),
  });
}
