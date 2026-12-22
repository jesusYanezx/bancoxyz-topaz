import { formatCurrency } from '@/core/utils/currency';
import { formatDate } from '@/core/utils/date';
import { getTransferStatus, type Transfer, type TransferStatus } from '@/domain/entities/Transfer';

export interface TransferRowModel {
  key: string;
  name: string;
  meta: string;
  amount: string;
  currency: string;
  status: TransferStatus;
}

const NEGATIVE_SIGN = '\u2212';

export const toTransferRowModel = (
  transfer: Transfer,
  today: string,
  index: number,
): TransferRowModel => {
  const status = getTransferStatus(transfer, today);
  const date = transfer.date === today ? 'Hoy' : formatDate(transfer.date);

  return {
    key: `${transfer.date}-${transfer.payee.document}-${transfer.value}-${index}`,
    name: transfer.payee.name,
    meta: status === 'scheduled' ? `Programada · ${date}` : date,
    amount: `${NEGATIVE_SIGN} ${formatCurrency(transfer.value, transfer.currency, { hideDecimals: true })}`,
    currency: transfer.currency,
    status,
  };
};

export const getFirstName = (fullName: string): string => fullName.trim().split(/\s+/)[0] ?? '';
