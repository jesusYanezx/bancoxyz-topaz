import { STORAGE_KEYS } from '@/core/constants/app';
import { parseStoredUser } from '@/data/mappers/userMapper';
import { setAccessToken, setUnauthorizedHandler } from '@/data/sources/api-client';
import { secureStorage } from '@/data/sources/secure-storage';
import type { AuthSession } from '@/domain/entities/AuthSession';
import type { ISessionRepository } from '@/domain/repositories/ISessionRepository';

export class SessionRepository implements ISessionRepository {
  async getSession(): Promise<AuthSession | null> {
    const [token, rawUser] = await Promise.all([
      secureStorage.get(STORAGE_KEYS.authToken),
      secureStorage.get(STORAGE_KEYS.authUser),
    ]);
    const user = parseStoredUser(rawUser);

    if (!token || !user) {
      setAccessToken(null);
      return null;
    }

    setAccessToken(token);
    return { token, user };
  }

  async saveSession(session: AuthSession): Promise<void> {
    await Promise.all([
      secureStorage.set(STORAGE_KEYS.authToken, session.token),
      secureStorage.set(STORAGE_KEYS.authUser, JSON.stringify(session.user)),
    ]);
    setAccessToken(session.token);
  }

  async clearSession(): Promise<void> {
    setAccessToken(null);
    await Promise.all([
      secureStorage.remove(STORAGE_KEYS.authToken),
      secureStorage.remove(STORAGE_KEYS.authUser),
    ]);
  }

  onSessionExpired(listener: () => void): () => void {
    setUnauthorizedHandler(() => {
      void this.clearSession().finally(listener);
    });
    return () => setUnauthorizedHandler(null);
  }
}
