import type { AuthSession } from '@/domain/entities/AuthSession';
import type { Credentials } from '@/domain/entities/Credentials';
import { AppError, isAppError } from '@/domain/errors/AppError';
import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';
import type { ISessionRepository } from '@/domain/repositories/ISessionRepository';
import { hasCredentialsErrors, validateCredentials } from '@/domain/validators/credentialsValidator';

export const INVALID_CREDENTIALS_MESSAGE = 'Correo o contraseña incorrectos.';

export class Login {
  constructor(
    private readonly authRepository: IAuthRepository,
    private readonly sessionRepository: ISessionRepository,
  ) {}

  async execute(credentials: Credentials): Promise<AuthSession> {
    const normalized: Credentials = {
      email: credentials.email.trim(),
      password: credentials.password,
    };

    if (hasCredentialsErrors(validateCredentials(normalized))) {
      throw new AppError('VALIDATION', 'Revisa los datos ingresados.');
    }

    let session: AuthSession;
    try {
      session = await this.authRepository.login(normalized);
    } catch (error) {
      if (isAppError(error) && error.code === 'UNAUTHORIZED') {
        throw new AppError('INVALID_CREDENTIALS', INVALID_CREDENTIALS_MESSAGE, error.status);
      }
      throw error;
    }

    await this.sessionRepository.saveSession(session);
    return session;
  }
}
