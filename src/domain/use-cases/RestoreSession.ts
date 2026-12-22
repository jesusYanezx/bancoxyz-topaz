import type { AuthSession } from '@/domain/entities/AuthSession';
import type { ISessionRepository } from '@/domain/repositories/ISessionRepository';

export class RestoreSession {
  constructor(private readonly sessionRepository: ISessionRepository) {}

  async execute(): Promise<AuthSession | null> {
    const session = await this.sessionRepository.getSession();
    return session && session.token.length > 0 ? session : null;
  }
}
