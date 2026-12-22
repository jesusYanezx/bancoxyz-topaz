import { API_ENDPOINTS } from '@/core/config/api';
import { toTransfers } from '@/data/mappers/transferMapper';
import { apiClient } from '@/data/sources/api-client';
import type { Transfer } from '@/domain/entities/Transfer';
import type { ITransferRepository } from '@/domain/repositories/ITransferRepository';

export class TransferRepository implements ITransferRepository {
  async getTransfers(): Promise<Transfer[]> {
    const { data } = await apiClient.get<unknown>(API_ENDPOINTS.transferList);
    return toTransfers(data);
  }
}
