import type { TransferFilters } from '@/domain/entities/TransferFilters';

export type TransferFiltersErrorCode = 'valueRange' | 'dateRange';

export type TransferFiltersErrors = Partial<Record<'maxValue' | 'toDate', TransferFiltersErrorCode>>;

export const validateTransferFilters = (filters: TransferFilters): TransferFiltersErrors => {
  const errors: TransferFiltersErrors = {};
  if (filters.minValue !== null && filters.maxValue !== null && filters.maxValue < filters.minValue) {
    errors.maxValue = 'valueRange';
  }
  if (filters.fromDate && filters.toDate && filters.toDate < filters.fromDate) {
    errors.toDate = 'dateRange';
  }
  return errors;
};

export const hasTransferFiltersErrors = (errors: TransferFiltersErrors): boolean =>
  Object.keys(errors).length > 0;
