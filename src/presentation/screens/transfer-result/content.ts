import { t } from '@/core/i18n';
import type { AppError } from '@/domain/errors/AppError';
import type { TransferOutcome } from '@/presentation/store/transfer-store';

export type ResultVariant = 'success' | 'scheduled' | 'failure';

export interface ResultContent {
  variant: ResultVariant;
  title: string;
  message: string;
}

const getFailureReason = (error: AppError): string => {
  switch (error.code) {
    case 'NETWORK':
      return t('result.failure.network');
    case 'VALIDATION':
      return t('result.failure.validation');
    default:
      return t('result.failure.server');
  }
};

export const getFailureMessage = (error: AppError): string =>
  `${getFailureReason(error)} ${t('result.failure.noDebit')}`;

export const getResultContent = (outcome: TransferOutcome): ResultContent => {
  if (outcome.kind === 'failure') {
    return {
      variant: 'failure',
      title: t('result.failure.title'),
      message: getFailureMessage(outcome.error),
    };
  }

  if (outcome.receipt.status === 'scheduled') {
    return {
      variant: 'scheduled',
      title: t('result.scheduled.title'),
      message: t('result.scheduled.message'),
    };
  }

  return {
    variant: 'success',
    title: t('result.success.title'),
    message: t('result.success.message'),
  };
};
