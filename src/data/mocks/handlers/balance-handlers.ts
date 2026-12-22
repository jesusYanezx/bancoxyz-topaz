import type MockAdapter from 'axios-mock-adapter';

import { API_ENDPOINTS } from '@/core/config/api';
import type { BalanceResponseDto } from '@/data/dto/BalanceResponseDto';
import type { MockDatabase } from '@/data/mocks/mock-database';
import { authenticate, type MockReply } from '@/data/mocks/mock-utils';

export const registerBalanceHandlers = (mock: MockAdapter, db: MockDatabase): void => {
  mock.onGet(API_ENDPOINTS.balance).reply((config): MockReply => {
    const user = authenticate(config, db);
    if (!user) {
      return [401];
    }

    const response: BalanceResponseDto = {
      currency: user.currency,
      accountBalance: user.accountBalance,
    };
    return [200, response];
  });
};
