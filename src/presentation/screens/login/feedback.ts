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
          title: 'Correo o contraseña incorrectos',
          message: 'Verifica tus datos e intenta de nuevo.',
        };
      case 'NETWORK':
        return {
          variant: 'error',
          title: 'No pudimos conectar con el servidor',
          message: 'Revisa tu conexión a internet e intenta de nuevo.',
        };
      case 'VALIDATION':
        return null;
      default:
        return {
          variant: 'error',
          title: 'No pudimos iniciar sesión',
          message: 'Intenta de nuevo en unos minutos.',
        };
    }
  }

  if (sessionExpired) {
    return {
      variant: 'warning',
      title: 'Tu sesión expiró',
      message: 'Por seguridad, inicia sesión nuevamente para continuar.',
    };
  }

  return null;
};
