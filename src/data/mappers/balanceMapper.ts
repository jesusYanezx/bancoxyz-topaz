import type { BalanceResponseDto } from '@/data/dto/BalanceResponseDto';
import type { AccountBalance } from '@/domain/entities/AccountBalance';
import { AppError } from '@/domain/errors/AppError';

const isBalanceResponseDto = (value: unknown): value is BalanceResponseDto => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.currency === 'string' &&
    candidate.currency.length > 0 &&
    typeof candidate.accountBalance === 'number' &&
    Number.isFinite(candidate.accountBalance)
  );
};

export const toAccountBalance = (data: unknown): AccountBalance => {
  if (!isBalanceResponseDto(data)) {
    throw new AppError('SERVER', 'La respuesta del servidor no es válida.');
  }
  return { amount: data.accountBalance, currency: data.currency };
};
