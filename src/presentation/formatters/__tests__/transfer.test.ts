import type { Transfer } from '@/domain/entities/Transfer';
import { getFirstName, toTransferRowModel } from '@/presentation/formatters/transfer';

const normalize = (value: string) => value.replace(/\s/g, ' ');

const transfer = (date: string): Transfer => ({
  value: 250000,
  date,
  currency: 'COP',
  payee: { document: '1020304050', name: 'Carlos Ramírez' },
});

describe('toTransferRowModel', () => {
  it('formats a past transfer', () => {
    const row = toTransferRowModel(transfer('2026-12-18'), '2026-12-22', 0);
    expect(row.status).toBe('completed');
    expect(normalize(row.meta)).toBe('18 dic 2026');
    expect(normalize(row.amount)).toBe('\u2212 $ 250.000');
    expect(row.currency).toBe('COP');
  });

  it('labels transfers made today', () => {
    expect(toTransferRowModel(transfer('2026-12-22'), '2026-12-22', 0).meta).toBe('Hoy');
  });

  it('labels scheduled transfers', () => {
    const row = toTransferRowModel(transfer('2026-12-24'), '2026-12-22', 0);
    expect(row.status).toBe('scheduled');
    expect(normalize(row.meta)).toBe('Programada · 24 dic 2026');
  });
});

describe('getFirstName', () => {
  it('returns the first word of the name', () => {
    expect(getFirstName('  Laura   Gómez ')).toBe('Laura');
  });
});
