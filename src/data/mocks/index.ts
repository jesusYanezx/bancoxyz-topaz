import type { AxiosInstance } from 'axios';
import MockAdapter from 'axios-mock-adapter';

import { registerAuthHandlers } from '@/data/mocks/handlers/auth-handlers';
import { registerBalanceHandlers } from '@/data/mocks/handlers/balance-handlers';
import { registerTransferHandlers } from '@/data/mocks/handlers/transfer-handlers';
import { createMockDatabase, type MockDatabase } from '@/data/mocks/mock-database';

export const DEFAULT_MOCK_DELAY = 700;

interface MockApiOptions {
  delay?: number;
  db?: MockDatabase;
}

export const setupMockApi = (
  client: AxiosInstance,
  { delay = DEFAULT_MOCK_DELAY, db = createMockDatabase() }: MockApiOptions = {},
): MockAdapter => {
  const mock = new MockAdapter(client, { delayResponse: delay, onNoMatch: 'throwException' });
  registerAuthHandlers(mock, db);
  registerBalanceHandlers(mock, db);
  registerTransferHandlers(mock, db);
  return mock;
};
