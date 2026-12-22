import { STORAGE_KEYS } from '@/core/constants/app';
import { setAccessToken, setUnauthorizedHandler } from '@/data/sources/api-client';
import { secureStorage } from '@/data/sources/secure-storage';
import type { ISessionRepository } from '@/domain/repositories/ISessionRepository';

export class SessionRepository implements ISessionRepository {
  async getToken(): Promise<string | null> {
    const token = await secureStorage.get(STORAGE_KEYS.authToken);
    setAccessToken(token);
    return token;
  }

  async saveToken(token: string): Promise<void> {
    await secureStorage.set(STORAGE_KEYS.authToken, token);
    setAccessToken(token);
  }

  async clearToken(): Promise<void> {
    setAccessToken(null);
    await secureStorage.remove(STORAGE_KEYS.authToken);
  }

  onSessionExpired(listener: () => void): () => void {
    setUnauthorizedHandler(() => {
      void this.clearToken().finally(listener);
    });
    return () => setUnauthorizedHandler(null);
  }
}
