import { toIsoDate } from '@/core/utils/date';
import {
  getStatusForDate,
  type TransferReceipt,
  type TransferRequest,
} from '@/domain/entities/Transfer';
import { AppError } from '@/domain/errors/AppError';
import type { ITransferRepository } from '@/domain/repositories/ITransferRepository';
import { hasTransferErrors, validateTransfer } from '@/domain/validators/transferValidator';

export const INVALID_TRANSFER_MESSAGE = 'Revisa los datos de la transferencia.';

export class MakeTransfer {
  constructor(
    private readonly transferRepository: ITransferRepository,
    private readonly now: () => Date = () => new Date(),
  ) {}

  async execute(request: TransferRequest): Promise<TransferReceipt> {
    const today = toIsoDate(this.now());
    const normalized: TransferRequest = {
      value: request.value,
      currency: request.currency.trim().toUpperCase(),
      payeeDocument: request.payeeDocument.trim(),
      date: request.date,
    };

    const errors = validateTransfer(normalized, { today });
    if (hasTransferErrors(errors)) {
      throw new AppError('VALIDATION', INVALID_TRANSFER_MESSAGE);
    }

    await this.transferRepository.makeTransfer(normalized);

    return { ...normalized, status: getStatusForDate(normalized.date, today) };
  }
}
