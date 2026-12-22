import type MockAdapter from 'axios-mock-adapter';

import { API_ENDPOINTS } from '@/core/config/api';
import type { LoginResponseDto } from '@/data/dto/LoginResponseDto';
import type { MockDatabase } from '@/data/mocks/mock-database';
import { parseBody, type MockReply } from '@/data/mocks/mock-utils';

export const registerAuthHandlers = (mock: MockAdapter, db: MockDatabase): void => {
  mock.onPost(API_ENDPOINTS.login).reply((config): MockReply => {
    const { email, password } = parseBody(config);

    if (typeof email !== 'string' || typeof password !== 'string') {
      return [401];
    }

    const user = db.findUserByCredentials(email, password);
    if (!user) {
      return [401];
    }

    const response: LoginResponseDto = {
      token: user.token,
      user: { id: user.id, name: user.name, email: user.email },
    };
    return [200, response];
  });
};
