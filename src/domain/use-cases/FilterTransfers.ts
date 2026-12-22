import type { Transfer } from '@/domain/entities/Transfer';
import { hasPayeeFilter, type TransferFilters } from '@/domain/entities/TransferFilters';

const normalizeText = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const matchesPayee = (transfer: Transfer, query: string): boolean => {
  const normalizedQuery = normalizeText(query);
  const digits = query.replace(/\D/g, '');
  return (
    normalizeText(transfer.payee.name).includes(normalizedQuery) ||
    (digits.length > 0 && digits === query.trim() && transfer.payee.document.includes(digits))
  );
};

const matchesValue = (transfer: Transfer, { minValue, maxValue }: TransferFilters): boolean =>
  (minValue === null || transfer.value >= minValue) &&
  (maxValue === null || transfer.value <= maxValue);

const matchesDate = (transfer: Transfer, { fromDate, toDate }: TransferFilters): boolean =>
  (fromDate === null || transfer.date >= fromDate) && (toDate === null || transfer.date <= toDate);

export class FilterTransfers {
  execute(transfers: readonly Transfer[], filters: TransferFilters): Transfer[] {
    const filterByPayee = hasPayeeFilter(filters);
    return transfers.filter(
      (transfer) =>
        (!filterByPayee || matchesPayee(transfer, filters.payee)) &&
        matchesValue(transfer, filters) &&
        matchesDate(transfer, filters),
    );
  }
}
