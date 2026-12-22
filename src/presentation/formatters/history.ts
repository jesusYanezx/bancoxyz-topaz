import { formatCurrency } from '@/core/utils/currency';
import { formatDate, formatDateRange } from '@/core/utils/date';
import { getTransferStatus, type Transfer, type TransferStatus } from '@/domain/entities/Transfer';
import {
  hasDateFilter,
  hasPayeeFilter,
  hasValueFilter,
  type TransferFilters,
} from '@/domain/entities/TransferFilters';
import { toTransferRowModel, type TransferRowModel } from '@/presentation/formatters/transfer';

export interface HistorySection {
  key: TransferStatus;
  title: string;
  data: TransferRowModel[];
}

export type FilterChipKey = 'payee' | 'value' | 'date';

export interface FilterChipModel {
  key: FilterChipKey;
  label: string;
}

const formatPeso = (value: number): string => formatCurrency(value, 'COP', { hideDecimals: true });

export const toHistorySections = (
  transfers: readonly Transfer[],
  today: string,
): HistorySection[] => {
  const scheduled = transfers
    .filter((transfer) => getTransferStatus(transfer, today) === 'scheduled')
    .sort((a, b) => a.date.localeCompare(b.date));
  const completed = transfers.filter(
    (transfer) => getTransferStatus(transfer, today) === 'completed',
  );

  const sections: HistorySection[] = [
    {
      key: 'scheduled',
      title: 'Programadas',
      data: scheduled.map((transfer, index) =>
        toTransferRowModel(transfer, today, index, 'history'),
      ),
    },
    {
      key: 'completed',
      title: 'Realizadas',
      data: completed.map((transfer, index) =>
        toTransferRowModel(transfer, today, index, 'history'),
      ),
    },
  ];

  return sections.filter((section) => section.data.length > 0);
};

export const formatValueRange = (min: number | null, max: number | null): string => {
  if (min !== null && max !== null) return `${formatPeso(min)} – ${formatPeso(max)}`;
  if (min !== null) return `Desde ${formatPeso(min)}`;
  return `Hasta ${formatPeso(max ?? 0)}`;
};

export const formatDateFilter = (from: string | null, to: string | null): string => {
  if (from && to) return formatDateRange(from, to);
  if (from) return `Desde ${formatDate(from)}`;
  return `Hasta ${formatDate(to ?? '')}`;
};

export const getFilterChips = (filters: TransferFilters): FilterChipModel[] => {
  const chips: FilterChipModel[] = [];
  if (hasPayeeFilter(filters)) chips.push({ key: 'payee', label: filters.payee.trim() });
  if (hasValueFilter(filters)) {
    chips.push({ key: 'value', label: formatValueRange(filters.minValue, filters.maxValue) });
  }
  if (hasDateFilter(filters)) {
    chips.push({ key: 'date', label: formatDateFilter(filters.fromDate, filters.toDate) });
  }
  return chips;
};

const pluralize = (count: number, singular: string, plural: string): string =>
  `${count} ${count === 1 ? singular : plural}`;

export const getHistorySubtitle = (count: number, filtered: boolean): string =>
  filtered
    ? `${pluralize(count, 'resultado', 'resultados')} con los filtros aplicados`
    : pluralize(count, 'movimiento', 'movimientos');
