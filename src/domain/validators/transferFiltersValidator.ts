import type { TransferFilters } from '@/domain/entities/TransferFilters';

export type TransferFiltersErrors = Partial<Record<'maxValue' | 'toDate', string>>;

export const TRANSFER_FILTERS_MESSAGES = {
  valueRange: 'El máximo no puede ser menor que el mínimo.',
  dateRange: 'La fecha final no puede ser anterior a la inicial.',
} as const;

export const validateTransferFilters = (filters: TransferFilters): TransferFiltersErrors => {
  const errors: TransferFiltersErrors = {};
  if (filters.minValue !== null && filters.maxValue !== null && filters.maxValue < filters.minValue) {
    errors.maxValue = TRANSFER_FILTERS_MESSAGES.valueRange;
  }
  if (filters.fromDate && filters.toDate && filters.toDate < filters.fromDate) {
    errors.toDate = TRANSFER_FILTERS_MESSAGES.dateRange;
  }
  return errors;
};

export const hasTransferFiltersErrors = (errors: TransferFiltersErrors): boolean =>
  Object.keys(errors).length > 0;
