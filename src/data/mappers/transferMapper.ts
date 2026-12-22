import type { TransferItemDto } from '@/data/dto/TransferListResponseDto';
import type { TransferRequestDto } from '@/data/dto/TransferRequestDto';
import type { TransferResponseDto } from '@/data/dto/TransferResponseDto';
import type { Transfer, TransferRequest } from '@/domain/entities/Transfer';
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

export const TRANSFER_REJECTED_MESSAGE = 'La transferencia no pudo ser procesada.';

const isTransferResponseDto = (value: unknown): value is TransferResponseDto => {
  if (!value || typeof value !== 'object') return false;
  const { status } = value as Record<string, unknown>;
  return status === 'success' || status === 'error';
};

export const toTransferRequestDto = (request: TransferRequest): TransferRequestDto => ({
  value: request.value,
  currency: request.currency,
  payeerDocument: request.payeeDocument,
  transferDate: request.date,
});

export const assertTransferSucceeded = (data: unknown): void => {
  if (!isTransferResponseDto(data)) {
    throw new AppError('SERVER', 'La respuesta del servidor no es válida.');
  }
  if (data.status === 'error') {
    throw new AppError('VALIDATION', TRANSFER_REJECTED_MESSAGE);
  }
};
