import type { LoginResponseDto, UserDto } from '@/data/dto/LoginResponseDto';
import type { AuthSession } from '@/domain/entities/AuthSession';
import type { User } from '@/domain/entities/User';
import { AppError } from '@/domain/errors/AppError';

const isUserDto = (value: unknown): value is UserDto => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'number' &&
    typeof candidate.name === 'string' &&
    typeof candidate.email === 'string'
  );
};

const isLoginResponseDto = (value: unknown): value is LoginResponseDto => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.token === 'string' && candidate.token.length > 0 && isUserDto(candidate.user);
};

export const toUser = (dto: UserDto): User => ({
  id: dto.id,
  name: dto.name,
  email: dto.email,
});

export const toAuthSession = (data: unknown): AuthSession => {
  if (!isLoginResponseDto(data)) {
    throw new AppError('SERVER', 'La respuesta del servidor no es válida.');
  }
  return { token: data.token, user: toUser(data.user) };
};

export const parseStoredUser = (raw: string | null): User | null => {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return isUserDto(parsed) ? toUser(parsed) : null;
  } catch {
    return null;
  }
};
