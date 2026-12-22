import type { AuthSession } from '@/domain/entities/AuthSession';
import type { ISessionRepository } from '@/domain/repositories/ISessionRepository';
import { Logout } from '@/domain/use-cases/Logout';
import { RestoreSession } from '@/domain/use-cases/RestoreSession';

const session: AuthSession = {
  token: 'token-123',
  user: { id: 1, name: 'Laura Gómez', email: 'laura@correo.com' },
};

const createRepository = (stored: AuthSession | null): jest.Mocked<ISessionRepository> => ({
  getSession: jest.fn().mockResolvedValue(stored),
  saveSession: jest.fn().mockResolvedValue(undefined),
  clearSession: jest.fn().mockResolvedValue(undefined),
  onSessionExpired: jest.fn().mockReturnValue(() => undefined),
});

describe('RestoreSession', () => {
  it('returns the stored session', async () => {
    const repository = createRepository(session);
    await expect(new RestoreSession(repository).execute()).resolves.toEqual(session);
  });

  it('returns null when there is no session', async () => {
    const repository = createRepository(null);
    await expect(new RestoreSession(repository).execute()).resolves.toBeNull();
  });

  it('returns null when the token is empty', async () => {
    const repository = createRepository({ ...session, token: '' });
    await expect(new RestoreSession(repository).execute()).resolves.toBeNull();
  });
});

describe('Logout', () => {
  it('clears the stored session', async () => {
    const repository = createRepository(session);
    await new Logout(repository).execute();
    expect(repository.clearSession).toHaveBeenCalledTimes(1);
  });
});
