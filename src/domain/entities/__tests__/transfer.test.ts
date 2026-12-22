import {
  getTransferStatus,
  sortTransfersByDateDesc,
  type Transfer,
} from '@/domain/entities/Transfer';

const build = (date: string): Transfer => ({
  value: 1000,
  date,
  currency: 'COP',
  payee: { document: '123456', name: 'Ana' },
});

describe('Transfer rules', () => {
  it('marks future transfers as scheduled', () => {
    expect(getTransferStatus(build('2026-12-24'), '2026-12-22')).toBe('scheduled');
    expect(getTransferStatus(build('2026-12-22'), '2026-12-22')).toBe('completed');
    expect(getTransferStatus(build('2026-12-01'), '2026-12-22')).toBe('completed');
  });

  it('sorts transfers from newest to oldest without mutating the input', () => {
    const input = [build('2026-10-01'), build('2026-12-24'), build('2026-11-15')];
    expect(sortTransfersByDateDesc(input).map((t) => t.date)).toEqual([
      '2026-12-24',
      '2026-11-15',
      '2026-10-01',
    ]);
    expect(input[0].date).toBe('2026-10-01');
  });
});
