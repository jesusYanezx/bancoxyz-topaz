import { isAxiosError } from 'axios';

import { AppError } from '@/domain/errors/AppError';

const extractMessage = (data: unknown): string | null => {
  if (data && typeof data === 'object' && 'message' in data) {
    const { message } = data as { message: unknown };
    return typeof message === 'string' ? message : null;
  }
  return null;
};

export const toAppError = (error: unknown): AppError => {
  if (!isAxiosError(error)) {
    return new AppError('UNKNOWN', 'Unexpected error');
  }

  if (!error.response) {
    return new AppError('NETWORK', 'Unable to reach the server');
  }

  const { status, data } = error.response;
  const message = extractMessage(data);

  if (status === 401) {
    return new AppError('UNAUTHORIZED', message ?? 'Invalid session', status);
  }

  if (status >= 400 && status < 500) {
    return new AppError('VALIDATION', message ?? 'Invalid request', status);
  }

  return new AppError('SERVER', message ?? 'Server unavailable', status);
};
