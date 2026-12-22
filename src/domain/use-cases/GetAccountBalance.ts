import type { AccountBalance } from '@/domain/entities/AccountBalance';
import type { IAccountRepository } from '@/domain/repositories/IAccountRepository';

export class GetAccountBalance {
  constructor(private readonly accountRepository: IAccountRepository) {}

  execute(): Promise<AccountBalance> {
    return this.accountRepository.getBalance();
  }
}
