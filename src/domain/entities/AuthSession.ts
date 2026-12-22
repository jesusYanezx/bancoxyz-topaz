import type { User } from '@/domain/entities/User';

export interface AuthSession {
  token: string;
  user: User;
}
