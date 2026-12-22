import type { Transfer } from '@/domain/entities/Transfer';
import { AppError } from '@/domain/errors/AppError';
import type { IAccountRepository } from '@/domain/repositories/IAccountRepository';
import type { ITransferRepository } from '@/domain/repositories/ITransferRepository';
import { GetAccountBalance } from '@/domain/use-cases/GetAccountBalance';
import { GetTransferHistory } from '@/domain/use-cases/GetTransferHistory';

const transfer = (date: string): Transfer => ({
  value: 1000,
  date,
  currency: 'COP',
  payee: { document: '123456', name: 'Ana' },
});

describe('GetAccountBalance', () => {
  it('returns the balance from the repository', async () => {
    const repository: IAccountRepository = {
      getBalance: jest.fn().mockResolvedValue({ amount: 100, currency: 'COP' }),
    };
    await expect(new GetAccountBalance(repository).execute()).resolves.toEqual({
      amount: 100,
      currency: 'COP',
    });
  });

  it('propagates repository errors', async () => {
    const repository: IAccountRepository = {
      getBalance: jest.fn().mockRejectedValue(new AppError('NETWORK', 'sin red')),
    };
    await expect(new GetAccountBalance(repository).execute()).rejects.toMatchObject({
      code: 'NETWORK',
    });
  });
});

describe('GetTransferHistory', () => {
  it('returns transfers sorted by date desc', async () => {
    const repository: ITransferRepository = {
      getTransfers: jest
        .fn()
        .mockResolvedValue([
          transfer('2026-11-01'),
          transfer('2026-12-20'),
          transfer('2026-12-01'),
        ]),
      makeTransfer: jest.fn(),
    };
    const result = await new GetTransferHistory(repository).execute();
    expect(result.map((t) => t.date)).toEqual(['2026-12-20', '2026-12-01', '2026-11-01']);
  });
});
