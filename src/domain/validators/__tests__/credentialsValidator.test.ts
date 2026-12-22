import {
  CREDENTIALS_MESSAGES,
  hasCredentialsErrors,
  validateCredentials,
} from '@/domain/validators/credentialsValidator';

describe('validateCredentials', () => {
  it('accepts a valid email and password', () => {
    const errors = validateCredentials({ email: 'laura@correo.com', password: 'Secreta123' });
    expect(errors).toEqual({});
    expect(hasCredentialsErrors(errors)).toBe(false);
  });

  it('requires both fields', () => {
    expect(validateCredentials({ email: '   ', password: '' })).toEqual({
      email: CREDENTIALS_MESSAGES.emailRequired,
      password: CREDENTIALS_MESSAGES.passwordRequired,
    });
  });

  it('rejects a malformed email', () => {
    const errors = validateCredentials({ email: 'laura@correo', password: 'x' });
    expect(errors.email).toBe(CREDENTIALS_MESSAGES.emailInvalid);
    expect(hasCredentialsErrors(errors)).toBe(true);
  });
});
