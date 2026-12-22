import { SessionRepository } from '@/data/repositories/SessionRepository';
import { Logout } from '@/domain/use-cases/Logout';
import { RestoreSession } from '@/domain/use-cases/RestoreSession';

const sessionRepository = new SessionRepository();

export const container = {
  sessionRepository,
  restoreSession: new RestoreSession(sessionRepository),
  logout: new Logout(sessionRepository),
} as const;
