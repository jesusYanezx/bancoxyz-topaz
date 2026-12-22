import { useQuery } from '@tanstack/react-query';
import { useCallback } from 'react';

import { QUERY_KEYS } from '@/core/constants/app';
import { container } from '@/di/container';
import type { Transfer } from '@/domain/entities/Transfer';
import type { TransferFilters } from '@/domain/entities/TransferFilters';
import type { AppError } from '@/domain/errors/AppError';

export const RECENT_TRANSFERS_LIMIT = 3;

export function useTransferHistory() {
  return useQuery<Transfer[], AppError>({
    queryKey: QUERY_KEYS.transferList,
    queryFn: () => container.getTransferHistory.execute(),
  });
}

export function useRecentTransfers(limit = RECENT_TRANSFERS_LIMIT) {
  return useQuery<Transfer[], AppError, Transfer[]>({
    queryKey: QUERY_KEYS.transferList,
    queryFn: () => container.getTransferHistory.execute(),
    select: (transfers) => transfers.slice(0, limit),
  });
}

export function useFilteredTransferHistory(filters: TransferFilters) {
  const select = useCallback(
    (transfers: Transfer[]) => container.filterTransfers.execute(transfers, filters),
    [filters],
  );

  return useQuery<Transfer[], AppError, Transfer[]>({
    queryKey: QUERY_KEYS.transferList,
    queryFn: () => container.getTransferHistory.execute(),
    select,
  });
}
