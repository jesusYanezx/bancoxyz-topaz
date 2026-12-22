import { sortTransfersByDateDesc, type Transfer } from '@/domain/entities/Transfer';
import type { ITransferRepository } from '@/domain/repositories/ITransferRepository';

export class GetTransferHistory {
  constructor(private readonly transferRepository: ITransferRepository) {}

  async execute(): Promise<Transfer[]> {
    const transfers = await this.transferRepository.getTransfers();
    return sortTransfersByDateDesc(transfers);
  }
}
