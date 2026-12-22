import type { AuthSession } from '@/domain/entities/AuthSession';
import type { Credentials } from '@/domain/entities/Credentials';

export interface IAuthRepository {
  login(credentials: Credentials): Promise<AuthSession>;
}
