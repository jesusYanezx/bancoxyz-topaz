import type { ISessionRepository } from '@/domain/repositories/ISessionRepository';
import { Logout } from '@/domain/use-cases/Logout';
import { RestoreSession } from '@/domain/use-cases/RestoreSession';

const createRepository = (token: string | null): jest.Mocked<ISessionRepository> => ({
  getToken: jest.fn().mockResolvedValue(token),
  saveToken: jest.fn().mockResolvedValue(undefined),
  clearToken: jest.fn().mockResolvedValue(undefined),
  onSessionExpired: jest.fn().mockReturnValue(() => undefined),
});

describe('RestoreSession', () => {
  it('returns the stored token', async () => {
    const repository = createRepository('token-123');
    await expect(new RestoreSession(repository).execute()).resolves.toBe('token-123');
  });

  it('returns null when there is no token', async () => {
    const repository = createRepository(null);
    await expect(new RestoreSession(repository).execute()).resolves.toBeNull();
  });

  it('returns null when the token is empty', async () => {
    const repository = createRepository('');
    await expect(new RestoreSession(repository).execute()).resolves.toBeNull();
  });
});

describe('Logout', () => {
  it('clears the stored token', async () => {
    const repository = createRepository('token-123');
    await new Logout(repository).execute();
    expect(repository.clearToken).toHaveBeenCalledTimes(1);
  });
});
