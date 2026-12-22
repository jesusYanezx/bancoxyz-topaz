import type { TransferRequest } from '@/domain/entities/Transfer';
import { AppError } from '@/domain/errors/AppError';
import type { ITransferRepository } from '@/domain/repositories/ITransferRepository';
import { INVALID_TRANSFER_MESSAGE, MakeTransfer } from '@/domain/use-cases/MakeTransfer';

const NOW = new Date(2026, 11, 22, 9, 41);

const createRepository = (): jest.Mocked<ITransferRepository> => ({
  getTransfers: jest.fn(),
  makeTransfer: jest.fn().mockResolvedValue(undefined),
});

const request = (overrides: Partial<TransferRequest> = {}): TransferRequest => ({
  value: 250000,
  currency: 'COP',
  payeeDocument: '1020456789',
  date: '2026-12-22',
  ...overrides,
});

describe('MakeTransfer', () => {
  it('sends the normalized request and returns a completed receipt for today', async () => {
    const repository = createRepository();
    const receipt = await new MakeTransfer(repository, () => NOW).execute(
      request({ payeeDocument: ' 1020456789 ', currency: 'cop' }),
    );

    expect(repository.makeTransfer).toHaveBeenCalledWith(request());
    expect(receipt).toEqual({ ...request(), status: 'completed' });
  });

  it('returns a scheduled receipt for a future date', async () => {
    const repository = createRepository();
    const receipt = await new MakeTransfer(repository, () => NOW).execute(
      request({ date: '2026-12-24' }),
    );
    expect(receipt.status).toBe('scheduled');
  });

  it('rejects invalid data without calling the repository', async () => {
    const repository = createRepository();
    await expect(
      new MakeTransfer(repository, () => NOW).execute(request({ date: '2026-12-01' })),
    ).rejects.toMatchObject({ code: 'VALIDATION', message: INVALID_TRANSFER_MESSAGE });
    expect(repository.makeTransfer).not.toHaveBeenCalled();
  });

  it('propagates repository errors', async () => {
    const repository = createRepository();
    repository.makeTransfer.mockRejectedValue(new AppError('NETWORK', 'Sin conexión'));
    await expect(new MakeTransfer(repository, () => NOW).execute(request())).rejects.toMatchObject({
      code: 'NETWORK',
    });
  });
});
