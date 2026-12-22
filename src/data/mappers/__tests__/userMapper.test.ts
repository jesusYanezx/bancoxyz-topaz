import { parseStoredUser, toAuthSession } from '@/data/mappers/userMapper';

describe('toAuthSession', () => {
  it('maps the login response to a session', () => {
    const dto = {
      token: 'token-123',
      user: { id: 7, name: 'Laura Gómez', email: 'laura@correo.com' },
    };
    expect(toAuthSession(dto)).toEqual(dto);
  });

  it('throws a SERVER error when the response is malformed', () => {
    expect(() => toAuthSession({ token: '', user: null })).toThrow(
      expect.objectContaining({ code: 'SERVER' }),
    );
  });
});

describe('parseStoredUser', () => {
  it('parses a stored user', () => {
    const raw = JSON.stringify({ id: 1, name: 'Laura', email: 'laura@correo.com' });
    expect(parseStoredUser(raw)).toEqual({ id: 1, name: 'Laura', email: 'laura@correo.com' });
  });

  it('returns null for missing or corrupt values', () => {
    expect(parseStoredUser(null)).toBeNull();
    expect(parseStoredUser('{not json')).toBeNull();
    expect(parseStoredUser(JSON.stringify({ id: '1' }))).toBeNull();
  });
});
