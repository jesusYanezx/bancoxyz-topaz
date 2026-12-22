import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';

import {
  EMPTY_TRANSFER_FILTERS,
  type TransferFilters,
} from '@/domain/entities/TransferFilters';
import type { FilterChipKey } from '@/presentation/formatters/history';
import {
  parseHistoryParams,
  toHistoryParams,
  type HistoryParams,
} from '@/presentation/navigation/history-params';

const CLEARED: Record<FilterChipKey, Partial<TransferFilters>> = {
  payee: { payee: '' },
  value: { minValue: null, maxValue: null },
  date: { fromDate: null, toDate: null },
};

export function useHistoryFilters() {
  const router = useRouter();
  const params = useLocalSearchParams<Partial<HistoryParams>>();
  const { q, min, max, from, to } = params;

  const filters = useMemo(
    () => parseHistoryParams({ q, min, max, from, to }),
    [q, min, max, from, to],
  );

  const setFilters = (next: TransferFilters) => router.setParams(toHistoryParams(next));

  return {
    filters,
    params: toHistoryParams(filters),
    setPayee: (payee: string) => setFilters({ ...filters, payee }),
    remove: (key: FilterChipKey) => setFilters({ ...filters, ...CLEARED[key] }),
    clear: () => setFilters(EMPTY_TRANSFER_FILTERS),
  };
}
