import type { ISessionRepository } from '@/domain/repositories/ISessionRepository';

export class Logout {
  constructor(private readonly sessionRepository: ISessionRepository) {}

  execute(): Promise<void> {
    return this.sessionRepository.clearSession();
  }
}
