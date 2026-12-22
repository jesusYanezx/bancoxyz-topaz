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

export type TransferErrors = Partial<Record<TransferField, string>>;

export const PAYEE_DOCUMENT_MIN_LENGTH = 6;
export const PAYEE_DOCUMENT_MAX_LENGTH = 10;

const PAYEE_DOCUMENT_PATTERN = new RegExp(
  `^\\d{${PAYEE_DOCUMENT_MIN_LENGTH},${PAYEE_DOCUMENT_MAX_LENGTH}}$`,
);
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export const TRANSFER_MESSAGES = {
  documentHint: `Solo números, entre ${PAYEE_DOCUMENT_MIN_LENGTH} y ${PAYEE_DOCUMENT_MAX_LENGTH} dígitos.`,
  documentRequired: 'Ingresa el documento del destinatario.',
  documentInvalid: `Usa solo números, entre ${PAYEE_DOCUMENT_MIN_LENGTH} y ${PAYEE_DOCUMENT_MAX_LENGTH} dígitos.`,
  valueRequired: 'Ingresa el valor a transferir.',
  valueExceedsBalance: 'El valor supera tu saldo disponible.',
  currencyInvalid: 'Selecciona una moneda válida.',
  dateRequired: 'Selecciona la fecha de la transferencia.',
  dateInvalid: 'Selecciona una fecha válida.',
  datePast: 'La fecha no puede ser anterior a hoy.',
} as const;

const isValidIsoDate = (value: string): boolean => {
  const match = ISO_DATE_PATTERN.exec(value);
  if (!match) return false;
  const [, year, month, day] = match.map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};

export const validatePayeeDocument = (document: string): string | undefined => {
  const trimmed = document.trim();
  if (trimmed.length === 0) return TRANSFER_MESSAGES.documentRequired;
  if (!PAYEE_DOCUMENT_PATTERN.test(trimmed)) return TRANSFER_MESSAGES.documentInvalid;
  return undefined;
};

export const validateValue = (
  value: number | null,
  currency: string,
  balance?: AccountBalance | null,
): string | undefined => {
  if (value === null || !Number.isFinite(value) || value <= 0) {
    return TRANSFER_MESSAGES.valueRequired;
  }
  if (balance && balance.currency === currency && value > balance.amount) {
    return TRANSFER_MESSAGES.valueExceedsBalance;
  }
  return undefined;
};

export const validateCurrency = (currency: string): string | undefined =>
  isSupportedCurrency(currency) ? undefined : TRANSFER_MESSAGES.currencyInvalid;

export const validateTransferDate = (date: string | null, today: string): string | undefined => {
  if (!date) return TRANSFER_MESSAGES.dateRequired;
  if (!isValidIsoDate(date)) return TRANSFER_MESSAGES.dateInvalid;
  if (date < today) return TRANSFER_MESSAGES.datePast;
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
