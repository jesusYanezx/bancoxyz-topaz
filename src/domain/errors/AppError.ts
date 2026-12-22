export type AppErrorCode =
  | 'UNAUTHORIZED'
  | 'INVALID_CREDENTIALS'
  | 'VALIDATION'
  | 'NETWORK'
  | 'SERVER'
  | 'UNKNOWN';

export class AppError extends Error {
  readonly code: AppErrorCode;
  readonly status?: number;

  constructor(code: AppErrorCode, message: string, status?: number) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.status = status;
  }
}

export const isAppError = (error: unknown): error is AppError => error instanceof AppError;

export const UNEXPECTED_ERROR_MESSAGE = 'Ocurrió un error inesperado.';

export const ensureAppError = (error: unknown): AppError =>
  isAppError(error) ? error : new AppError('UNKNOWN', UNEXPECTED_ERROR_MESSAGE);
