import { parseAmountInput } from '@/core/utils/currency';
import { EMPTY_TRANSFER_FILTERS, type TransferFilters } from '@/domain/entities/TransferFilters';

export interface HistoryParams {
  q: string;
  min: string;
  max: string;
  from: string;
  to: string;
  [key: string]: string;
}

type RawParams = Partial<Record<keyof HistoryParams, string | string[]>>;

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const first = (value: string | string[] | undefined): string =>
  (Array.isArray(value) ? value[0] : value) ?? '';

const toAmount = (value: string): number | null => {
  if (!/^\d+$/.test(value)) return null;
  const amount = parseAmountInput(value);
  return amount !== null && amount >= 0 ? amount : null;
};

const toDate = (value: string): string | null => (ISO_DATE_PATTERN.test(value) ? value : null);

export const parseHistoryParams = (params: RawParams): TransferFilters => ({
  ...EMPTY_TRANSFER_FILTERS,
  payee: first(params.q),
  minValue: toAmount(first(params.min).trim()),
  maxValue: toAmount(first(params.max).trim()),
  fromDate: toDate(first(params.from).trim()),
  toDate: toDate(first(params.to).trim()),
});

export const toHistoryParams = (filters: TransferFilters): HistoryParams => ({
  q: filters.payee,
  min: filters.minValue === null ? '' : String(filters.minValue),
  max: filters.maxValue === null ? '' : String(filters.maxValue),
  from: filters.fromDate ?? '',
  to: filters.toDate ?? '',
});
