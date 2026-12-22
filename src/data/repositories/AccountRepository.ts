import { API_ENDPOINTS } from '@/core/config/api';
import { toAccountBalance } from '@/data/mappers/balanceMapper';
import { apiClient } from '@/data/sources/api-client';
import type { AccountBalance } from '@/domain/entities/AccountBalance';
import type { IAccountRepository } from '@/domain/repositories/IAccountRepository';

export class AccountRepository implements IAccountRepository {
  async getBalance(): Promise<AccountBalance> {
    const { data } = await apiClient.get<unknown>(API_ENDPOINTS.balance);
    return toAccountBalance(data);
  }
}
