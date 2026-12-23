import { t } from '@/core/i18n';
import type { AppError } from '@/domain/errors/AppError';
import type { BannerProps } from '@/presentation/components/ui/Banner/props';

export const getLoginFeedback = (
  error: AppError | null,
  sessionExpired: boolean,
): BannerProps | null => {
  if (error) {
    switch (error.code) {
      case 'INVALID_CREDENTIALS':
        return {
          variant: 'error',
          title: t('login.feedback.invalidCredentials.title'),
          message: t('login.feedback.invalidCredentials.message'),
        };
      case 'NETWORK':
        return {
          variant: 'error',
          title: t('login.feedback.network.title'),
          message: t('login.feedback.network.message'),
        };
      case 'VALIDATION':
        return null;
      default:
        return {
          variant: 'error',
          title: t('login.feedback.generic.title'),
          message: t('login.feedback.generic.message'),
        };
    }
  }

  if (sessionExpired) {
    return {
      variant: 'warning',
      title: t('login.feedback.sessionExpired.title'),
      message: t('login.feedback.sessionExpired.message'),
    };
  }

  return null;
};
