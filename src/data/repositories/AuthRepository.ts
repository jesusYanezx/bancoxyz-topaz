import { API_ENDPOINTS } from '@/core/config/api';
import type { LoginRequestDto } from '@/data/dto/LoginRequestDto';
import { toAuthSession } from '@/data/mappers/userMapper';
import { apiClient } from '@/data/sources/api-client';
import type { AuthSession } from '@/domain/entities/AuthSession';
import type { Credentials } from '@/domain/entities/Credentials';
import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';

export class AuthRepository implements IAuthRepository {
  async login(credentials: Credentials): Promise<AuthSession> {
    const body: LoginRequestDto = { email: credentials.email, password: credentials.password };
    const { data } = await apiClient.post<unknown>(API_ENDPOINTS.login, body);
    return toAuthSession(data);
  }
}
