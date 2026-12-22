export interface TransferFilters {
  payee: string;
  minValue: number | null;
  maxValue: number | null;
  fromDate: string | null;
  toDate: string | null;
}

export const EMPTY_TRANSFER_FILTERS: TransferFilters = {
  payee: '',
  minValue: null,
  maxValue: null,
  fromDate: null,
  toDate: null,
};

export const hasPayeeFilter = (filters: TransferFilters): boolean =>
  filters.payee.trim().length > 0;

export const hasValueFilter = (filters: TransferFilters): boolean =>
  filters.minValue !== null || filters.maxValue !== null;

export const hasDateFilter = (filters: TransferFilters): boolean =>
  filters.fromDate !== null || filters.toDate !== null;

export const countActiveFilters = (filters: TransferFilters): number =>
  [hasPayeeFilter(filters), hasValueFilter(filters), hasDateFilter(filters)].filter(Boolean)
    .length;
