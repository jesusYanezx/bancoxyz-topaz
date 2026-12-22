import { env } from '@/core/config/env';
import { setupMockApi } from '@/data/mocks';
import { AuthRepository } from '@/data/repositories/AuthRepository';
import { SessionRepository } from '@/data/repositories/SessionRepository';
import { apiClient } from '@/data/sources/api-client';
import { Login } from '@/domain/use-cases/Login';
import { Logout } from '@/domain/use-cases/Logout';
import { RestoreSession } from '@/domain/use-cases/RestoreSession';

if (env.useMockApi) {
  setupMockApi(apiClient);
}

const sessionRepository = new SessionRepository();
const authRepository = new AuthRepository();

export const container = {
  sessionRepository,
  login: new Login(authRepository, sessionRepository),
  restoreSession: new RestoreSession(sessionRepository),
  logout: new Logout(sessionRepository),
} as const;
