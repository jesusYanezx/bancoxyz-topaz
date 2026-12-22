import { useQuery, useQueryClient } from '@tanstack/react-query';

import { QUERY_KEYS } from '@/core/constants/app';
import { container } from '@/di/container';

export function useBalanceVisibility() {
  const queryClient = useQueryClient();
  const { data: hidden = false } = useQuery({
    queryKey: QUERY_KEYS.balanceHidden,
    queryFn: () => container.preferencesRepository.getBalanceHidden(),
    staleTime: Infinity,
  });

  const toggle = async () => {
    const next = !hidden;
    await queryClient.cancelQueries({ queryKey: QUERY_KEYS.balanceHidden });
    queryClient.setQueryData(QUERY_KEYS.balanceHidden, next);
    await container.preferencesRepository.setBalanceHidden(next).catch(() => undefined);
  };

  return { hidden, toggle };
}
