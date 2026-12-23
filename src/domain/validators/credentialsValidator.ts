import { isNonEmpty, isValidEmail } from '@/core/utils/validation';
import type { Credentials } from '@/domain/entities/Credentials';

export type CredentialsErrorCode = 'emailRequired' | 'emailInvalid' | 'passwordRequired';

export type CredentialsErrors = Partial<Record<keyof Credentials, CredentialsErrorCode>>;

export const validateEmail = (email: string): CredentialsErrorCode | undefined => {
  if (!isNonEmpty(email)) return 'emailRequired';
  if (!isValidEmail(email)) return 'emailInvalid';
  return undefined;
};

export const validatePassword = (password: string): CredentialsErrorCode | undefined =>
  password.length > 0 ? undefined : 'passwordRequired';

export const validateCredentials = (credentials: Credentials): CredentialsErrors => {
  const errors: CredentialsErrors = {};
  const email = validateEmail(credentials.email);
  const password = validatePassword(credentials.password);
  if (email) errors.email = email;
  if (password) errors.password = password;
  return errors;
};

export const hasCredentialsErrors = (errors: CredentialsErrors): boolean =>
  Object.keys(errors).length > 0;
