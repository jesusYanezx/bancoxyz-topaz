import type { AuthSession } from '@/domain/entities/AuthSession';

export interface ISessionRepository {
  getSession(): Promise<AuthSession | null>;
  saveSession(session: AuthSession): Promise<void>;
  clearSession(): Promise<void>;
  onSessionExpired(listener: () => void): () => void;
}
