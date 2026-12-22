import type { AccountBalance } from '@/domain/entities/AccountBalance';

export interface IAccountRepository {
  getBalance(): Promise<AccountBalance>;
}
