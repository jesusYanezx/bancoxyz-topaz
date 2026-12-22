import { useQuery } from '@tanstack/react-query';

import { QUERY_KEYS } from '@/core/constants/app';
import { container } from '@/di/container';
import type { AccountBalance } from '@/domain/entities/AccountBalance';
import type { AppError } from '@/domain/errors/AppError';

export function useBalance() {
  return useQuery<AccountBalance, AppError>({
    queryKey: QUERY_KEYS.balance,
    queryFn: () => container.getAccountBalance.execute(),
  });
}
