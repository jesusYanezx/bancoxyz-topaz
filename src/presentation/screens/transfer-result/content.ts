import type { AppError } from '@/domain/errors/AppError';
import type { TransferOutcome } from '@/presentation/store/transfer-store';

export type ResultVariant = 'success' | 'scheduled' | 'failure';

export interface ResultContent {
  variant: ResultVariant;
  title: string;
  message: string;
}

const NO_DEBIT = 'No se realizó ningún débito a tu cuenta.';

export const getFailureMessage = (error: AppError): string => {
  switch (error.code) {
    case 'NETWORK':
      return `Hubo un problema de conexión con el servidor. ${NO_DEBIT}`;
    case 'VALIDATION':
      return `El banco rechazó la transferencia. Revisa los datos e inténtalo de nuevo. ${NO_DEBIT}`;
    default:
      return `El servidor no pudo procesar la transferencia. ${NO_DEBIT}`;
  }
};

export const getResultContent = (outcome: TransferOutcome): ResultContent => {
  if (outcome.kind === 'failure') {
    return {
      variant: 'failure',
      title: 'No pudimos completar la transferencia',
      message: getFailureMessage(outcome.error),
    };
  }

  if (outcome.receipt.status === 'scheduled') {
    return {
      variant: 'scheduled',
      title: 'Transferencia programada',
      message: 'Registramos tu transferencia. Se ejecutará automáticamente en la fecha indicada.',
    };
  }

  return {
    variant: 'success',
    title: '¡Transferencia exitosa!',
    message: 'El dinero ya está en camino a la cuenta del destinatario.',
  };
};
