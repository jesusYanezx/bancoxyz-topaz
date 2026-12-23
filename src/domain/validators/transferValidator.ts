import { isSupportedCurrency } from '@/core/constants/app';
import type { AccountBalance } from '@/domain/entities/AccountBalance';

export interface TransferDraftInput {
  payeeDocument: string;
  value: number | null;
  currency: string;
  date: string | null;
}

export interface TransferValidationContext {
  today: string;
  balance?: AccountBalance | null;
}

export type TransferField = 'payeeDocument' | 'value' | 'currency' | 'date';

export type TransferErrorCode =
  | 'documentRequired'
  | 'documentInvalid'
  | 'valueRequired'
  | 'valueExceedsBalance'
  | 'currencyInvalid'
  | 'dateRequired'
  | 'dateInvalid'
  | 'datePast';

export type TransferErrors = Partial<Record<TransferField, TransferErrorCode>>;

export const PAYEE_DOCUMENT_MIN_LENGTH = 6;
export const PAYEE_DOCUMENT_MAX_LENGTH = 10;

const PAYEE_DOCUMENT_PATTERN = new RegExp(
  `^\\d{${PAYEE_DOCUMENT_MIN_LENGTH},${PAYEE_DOCUMENT_MAX_LENGTH}}$`,
);
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const isValidIsoDate = (value: string): boolean => {
  const match = ISO_DATE_PATTERN.exec(value);
  if (!match) return false;
  const [, year, month, day] = match.map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};

export const validatePayeeDocument = (document: string): TransferErrorCode | undefined => {
  const trimmed = document.trim();
  if (trimmed.length === 0) return 'documentRequired';
  if (!PAYEE_DOCUMENT_PATTERN.test(trimmed)) return 'documentInvalid';
  return undefined;
};

export const validateValue = (
  value: number | null,
  currency: string,
  balance?: AccountBalance | null,
): TransferErrorCode | undefined => {
  if (value === null || !Number.isFinite(value) || value <= 0) {
    return 'valueRequired';
  }
  if (balance && balance.currency === currency && value > balance.amount) {
    return 'valueExceedsBalance';
  }
  return undefined;
};

export const validateCurrency = (currency: string): TransferErrorCode | undefined =>
  isSupportedCurrency(currency) ? undefined : 'currencyInvalid';

export const validateTransferDate = (date: string | null, today: string): TransferErrorCode | undefined => {
  if (!date) return 'dateRequired';
  if (!isValidIsoDate(date)) return 'dateInvalid';
  if (date < today) return 'datePast';
  return undefined;
};

export const validateTransfer = (
  input: TransferDraftInput,
  { today, balance }: TransferValidationContext,
): TransferErrors => {
  const errors: TransferErrors = {};
  const payeeDocument = validatePayeeDocument(input.payeeDocument);
  const value = validateValue(input.value, input.currency, balance);
  const currency = validateCurrency(input.currency);
  const date = validateTransferDate(input.date, today);
  if (payeeDocument) errors.payeeDocument = payeeDocument;
  if (value) errors.value = value;
  if (currency) errors.currency = currency;
  if (date) errors.date = date;
  return errors;
};

export const hasTransferErrors = (errors: TransferErrors): boolean =>
  Object.keys(errors).length > 0;
