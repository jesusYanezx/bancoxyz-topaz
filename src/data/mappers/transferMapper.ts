import type { TransferItemDto } from '@/data/dto/TransferListResponseDto';
import type { Transfer } from '@/domain/entities/Transfer';
import { AppError } from '@/domain/errors/AppError';

const isPayeerDto = (value: unknown): boolean => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.document === 'string' && typeof candidate.name === 'string';
};

const isTransferItemDto = (value: unknown): value is TransferItemDto => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.value === 'number' &&
    Number.isFinite(candidate.value) &&
    typeof candidate.date === 'string' &&
    typeof candidate.currency === 'string' &&
    isPayeerDto(candidate.payeer)
  );
};

export const toTransfer = (dto: TransferItemDto): Transfer => ({
  value: dto.value,
  date: dto.date,
  currency: dto.currency,
  payee: { document: dto.payeer.document, name: dto.payeer.name },
});

export const toTransfers = (data: unknown): Transfer[] => {
  if (!Array.isArray(data) || !data.every(isTransferItemDto)) {
    throw new AppError('SERVER', 'La respuesta del servidor no es válida.');
  }
  return data.map(toTransfer);
};
