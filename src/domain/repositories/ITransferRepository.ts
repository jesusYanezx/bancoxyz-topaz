import type { Transfer } from '@/domain/entities/Transfer';

export interface ITransferRepository {
  getTransfers(): Promise<Transfer[]>;
}
