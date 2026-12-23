import { t } from '@/core/i18n';
import type { CredentialsErrorCode } from '@/domain/validators/credentialsValidator';
import type { TransferFiltersErrorCode } from '@/domain/validators/transferFiltersValidator';
import {
  PAYEE_DOCUMENT_MAX_LENGTH,
  PAYEE_DOCUMENT_MIN_LENGTH,
  type TransferErrorCode,
} from '@/domain/validators/transferValidator';

const DOCUMENT_LENGTH = { min: PAYEE_DOCUMENT_MIN_LENGTH, max: PAYEE_DOCUMENT_MAX_LENGTH };

export const getCredentialsErrorMessage = (code: CredentialsErrorCode | undefined) =>
  code ? t(`validation.credentials.${code}`) : undefined;

export const getTransferErrorMessage = (code: TransferErrorCode | undefined) =>
  code ? t(`validation.transfer.${code}`, DOCUMENT_LENGTH) : undefined;

export const getFiltersErrorMessage = (code: TransferFiltersErrorCode | undefined) =>
  code ? t(`validation.filters.${code}`) : undefined;

export const getDocumentHint = () => t('transfer.documentHint', DOCUMENT_LENGTH);
