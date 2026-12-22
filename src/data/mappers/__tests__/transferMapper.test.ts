import { toTransfers } from '@/data/mappers/transferMapper';
import { AppError } from '@/domain/errors/AppError';

const item = {
  value: 250000,
  date: '2026-12-20',
  currency: 'COP',
  payeer: { document: '1020304050', name: 'Carlos Ramírez' },
};

describe('toTransfers', () => {
  it('maps payeer into payee', () => {
    expect(toTransfers([item])).toEqual([
      {
        value: 250000,
        date: '2026-12-20',
        currency: 'COP',
        payee: { document: '1020304050', name: 'Carlos Ramírez' },
      },
    ]);
  });

  it('accepts an empty list', () => {
    expect(toTransfers([])).toEqual([]);
  });

  it.each([null, {}, [{ ...item, payeer: null }], [{ ...item, value: '1' }]])(
    'throws a server error for %p',
    (payload) => {
      expect(() => toTransfers(payload)).toThrow(AppError);
    },
  );
});
