import type { AuthSession } from '@/domain/entities/AuthSession';
import { AppError } from '@/domain/errors/AppError';
import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';
import type { ISessionRepository } from '@/domain/repositories/ISessionRepository';
import { INVALID_CREDENTIALS_MESSAGE, Login } from '@/domain/use-cases/Login';

const session: AuthSession = {
  token: 'token-123',
  user: { id: 7, name: 'Laura Gómez', email: 'laura@correo.com' },
};

const createAuthRepository = (): jest.Mocked<IAuthRepository> => ({
  login: jest.fn().mockResolvedValue(session),
});

const createSessionRepository = (): jest.Mocked<ISessionRepository> => ({
  getSession: jest.fn().mockResolvedValue(null),
  saveSession: jest.fn().mockResolvedValue(undefined),
  clearSession: jest.fn().mockResolvedValue(undefined),
  onSessionExpired: jest.fn().mockReturnValue(() => undefined),
});

describe('Login', () => {
  it('authenticates, stores the session and returns it', async () => {
    const authRepository = createAuthRepository();
    const sessionRepository = createSessionRepository();
    const login = new Login(authRepository, sessionRepository);

    await expect(
      login.execute({ email: '  laura@correo.com ', password: 'Secreta123' }),
    ).resolves.toEqual(session);

    expect(authRepository.login).toHaveBeenCalledWith({
      email: 'laura@correo.com',
      password: 'Secreta123',
    });
    expect(sessionRepository.saveSession).toHaveBeenCalledWith(session);
  });

  it('rejects invalid input without calling the API', async () => {
    const authRepository = createAuthRepository();
    const sessionRepository = createSessionRepository();
    const login = new Login(authRepository, sessionRepository);

    await expect(login.execute({ email: 'laura@', password: '' })).rejects.toMatchObject({
      code: 'VALIDATION',
    });
    expect(authRepository.login).not.toHaveBeenCalled();
    expect(sessionRepository.saveSession).not.toHaveBeenCalled();
  });

  it('maps a 401 response to invalid credentials', async () => {
    const authRepository = createAuthRepository();
    authRepository.login.mockRejectedValue(new AppError('UNAUTHORIZED', 'Unauthorized', 401));
    const sessionRepository = createSessionRepository();
    const login = new Login(authRepository, sessionRepository);

    await expect(
      login.execute({ email: 'laura@correo.com', password: 'incorrecta' }),
    ).rejects.toMatchObject({
      code: 'INVALID_CREDENTIALS',
      message: INVALID_CREDENTIALS_MESSAGE,
      status: 401,
    });
    expect(sessionRepository.saveSession).not.toHaveBeenCalled();
  });

  it('propagates network errors unchanged', async () => {
    const networkError = new AppError('NETWORK', 'Sin conexión');
    const authRepository = createAuthRepository();
    authRepository.login.mockRejectedValue(networkError);
    const login = new Login(authRepository, createSessionRepository());

    await expect(
      login.execute({ email: 'laura@correo.com', password: 'Secreta123' }),
    ).rejects.toBe(networkError);
  });
});
