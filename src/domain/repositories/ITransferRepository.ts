import type { Transfer, TransferRequest } from '@/domain/entities/Transfer';

export interface ITransferRepository {
  getTransfers(): Promise<Transfer[]>;
  makeTransfer(request: TransferRequest): Promise<void>;
}
