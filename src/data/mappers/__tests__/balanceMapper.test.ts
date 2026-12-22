import { toAccountBalance } from '@/data/mappers/balanceMapper';
import { AppError } from '@/domain/errors/AppError';

describe('toAccountBalance', () => {
  it('maps the balance response', () => {
    expect(toAccountBalance({ currency: 'COP', accountBalance: 4850000 })).toEqual({
      amount: 4850000,
      currency: 'COP',
    });
  });

  it.each([
    null,
    {},
    { currency: 'COP' },
    { currency: '', accountBalance: 10 },
    { currency: 'COP', accountBalance: '10' },
  ])('throws a server error for %p', (payload) => {
    expect(() => toAccountBalance(payload)).toThrow(AppError);
  });
});
