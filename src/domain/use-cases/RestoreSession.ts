import type { ISessionRepository } from '@/domain/repositories/ISessionRepository';

export class RestoreSession {
  constructor(private readonly sessionRepository: ISessionRepository) {}

  async execute(): Promise<string | null> {
    const token = await this.sessionRepository.getToken();
    return token && token.length > 0 ? token : null;
  }
}
