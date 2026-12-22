import { API_ENDPOINTS } from '@/core/config/api';
import {
  assertTransferSucceeded,
  toTransferRequestDto,
  toTransfers,
} from '@/data/mappers/transferMapper';
import { apiClient } from '@/data/sources/api-client';
import type { Transfer, TransferRequest } from '@/domain/entities/Transfer';
import type { ITransferRepository } from '@/domain/repositories/ITransferRepository';

export class TransferRepository implements ITransferRepository {
  async getTransfers(): Promise<Transfer[]> {
    const { data } = await apiClient.get<unknown>(API_ENDPOINTS.transferList);
    return toTransfers(data);
  }

  async makeTransfer(request: TransferRequest): Promise<void> {
    const { data } = await apiClient.post<unknown>(
      API_ENDPOINTS.transfer,
      toTransferRequestDto(request),
    );
    assertTransferSucceeded(data);
  }
}
