import { isSupportedCurrency } from '@/core/constants/app';
import { t } from '@/core/i18n';
import { formatCurrency } from '@/core/utils/currency';
import { formatDate, formatWeekdayDate } from '@/core/utils/date';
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

export type TransferRowVariant = 'recent' | 'history';

export const toTransferRowModel = (
  transfer: Transfer,
  today: string,
  index: number,
  variant: TransferRowVariant = 'recent',
): TransferRowModel => {
  const status = getTransferStatus(transfer, today);
  const date = transfer.date === today ? t('common.today') : formatDate(transfer.date);
  const scheduledMeta =
    variant === 'history'
      ? t('transferRow.scheduledHistory', { date: formatDate(transfer.date) })
      : t('transferRow.scheduledRecent', { date });

  return {
    key: `${transfer.date}-${transfer.payee.document}-${transfer.value}-${index}`,
    name: transfer.payee.name,
    meta: status === 'scheduled' ? scheduledMeta : date,
    amount: `${NEGATIVE_SIGN} ${formatCurrency(transfer.value, transfer.currency, { hideDecimals: true })}`,
    currency: transfer.currency,
    status,
  };
};

export const getFirstName = (fullName: string): string => fullName.trim().split(/\s+/)[0] ?? '';

export const formatDocument = (document: string): string =>
  document.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const formatAmountWithCurrency = (value: number, currency: string): string =>
  `${formatCurrency(value, currency)} ${currency}`;

export const formatCurrencyLabel = (currency: string): string =>
  isSupportedCurrency(currency)
    ? `${currency} · ${t(`common.currencyNames.${currency}`)}`
    : currency;

export const formatScheduledMessage = (date: string): string =>
  t('transfer.scheduledMessage', { date: formatWeekdayDate(date) });

export const formatTransferDateLabel = (date: string, today: string): string =>
  date === today ? t('transferRow.dateToday', { date: formatDate(date) }) : formatDate(date);
