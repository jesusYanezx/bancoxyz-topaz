import { env } from '@/core/config/env';
import { AccountRepository } from '@/data/repositories/AccountRepository';
import { AuthRepository } from '@/data/repositories/AuthRepository';
import { PreferencesRepository } from '@/data/repositories/PreferencesRepository';
import { SessionRepository } from '@/data/repositories/SessionRepository';
import { TransferRepository } from '@/data/repositories/TransferRepository';
import { apiClient } from '@/data/sources/api-client';
import { FilterTransfers } from '@/domain/use-cases/FilterTransfers';
import { GetAccountBalance } from '@/domain/use-cases/GetAccountBalance';
import { GetTransferHistory } from '@/domain/use-cases/GetTransferHistory';
import { Login } from '@/domain/use-cases/Login';
import { Logout } from '@/domain/use-cases/Logout';
import { MakeTransfer } from '@/domain/use-cases/MakeTransfer';
import { RestoreSession } from '@/domain/use-cases/RestoreSession';

if (__DEV__ && env.useMockApi) {
  const { setupMockApi } = require('@/data/mocks') as typeof import('@/data/mocks');
  setupMockApi(apiClient);
}

const sessionRepository = new SessionRepository();
const authRepository = new AuthRepository();
const accountRepository = new AccountRepository();
const transferRepository = new TransferRepository();
const preferencesRepository = new PreferencesRepository();

export const container = {
  sessionRepository,
  preferencesRepository,
  login: new Login(authRepository, sessionRepository),
  restoreSession: new RestoreSession(sessionRepository),
  logout: new Logout(sessionRepository),
  getAccountBalance: new GetAccountBalance(accountRepository),
  getTransferHistory: new GetTransferHistory(transferRepository),
  makeTransfer: new MakeTransfer(transferRepository),
  filterTransfers: new FilterTransfers(),
} as const;
