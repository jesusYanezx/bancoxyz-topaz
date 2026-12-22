import { isNonEmpty, isValidEmail } from '@/core/utils/validation';
import type { Credentials } from '@/domain/entities/Credentials';

export type CredentialsErrors = Partial<Record<keyof Credentials, string>>;

export const CREDENTIALS_MESSAGES = {
  emailRequired: 'Ingresa tu correo electrónico.',
  emailInvalid: 'Ingresa un correo válido, por ejemplo nombre@correo.com.',
  passwordRequired: 'Ingresa tu contraseña.',
} as const;

export const validateEmail = (email: string): string | undefined => {
  if (!isNonEmpty(email)) return CREDENTIALS_MESSAGES.emailRequired;
  if (!isValidEmail(email)) return CREDENTIALS_MESSAGES.emailInvalid;
  return undefined;
};

export const validatePassword = (password: string): string | undefined =>
  password.length > 0 ? undefined : CREDENTIALS_MESSAGES.passwordRequired;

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
