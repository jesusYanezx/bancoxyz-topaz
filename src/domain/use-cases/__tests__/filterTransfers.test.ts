import type { Transfer } from '@/domain/entities/Transfer';
import {
  countActiveFilters,
  EMPTY_TRANSFER_FILTERS,
  type TransferFilters,
} from '@/domain/entities/TransferFilters';
import { FilterTransfers } from '@/domain/use-cases/FilterTransfers';

const transfer = (name: string, value: number, date: string, document = '1020304050'): Transfer => ({
  value,
  date,
  currency: 'COP',
  payee: { name, document },
});

const transfers: Transfer[] = [
  transfer('Mariana López', 250000, '2026-12-24', '52123456'),
  transfer('Carlos Ramírez', 180000, '2026-12-22'),
  transfer('Mariana López', 640000, '2026-12-12', '52123456'),
  transfer('Sofía Herrera', 430000, '2026-12-02', '79876543'),
  transfer('Andrés Torres', 1500000, '2026-11-28', '1098765432'),
];

const filter = (filters: Partial<TransferFilters>) =>
  new FilterTransfers().execute(transfers, { ...EMPTY_TRANSFER_FILTERS, ...filters });

describe('FilterTransfers', () => {
  it('returns every transfer without filters', () => {
    expect(filter({})).toHaveLength(transfers.length);
  });

  it('filters by name ignoring case and accents', () => {
    expect(filter({ payee: 'sofia' }).map((t) => t.payee.name)).toEqual(['Sofía Herrera']);
    expect(filter({ payee: '  RAMIREZ ' }).map((t) => t.payee.name)).toEqual(['Carlos Ramírez']);
  });

  it('filters by document when the query is numeric', () => {
    expect(filter({ payee: '5212' })).toHaveLength(2);
  });

  it('filters by value range inclusively', () => {
    expect(filter({ minValue: 250000, maxValue: 640000 }).map((t) => t.value)).toEqual([
      250000, 640000, 430000,
    ]);
    expect(filter({ minValue: 1000000 }).map((t) => t.value)).toEqual([1500000]);
    expect(filter({ maxValue: 180000 }).map((t) => t.value)).toEqual([180000]);
  });

  it('filters by date range inclusively', () => {
    expect(filter({ fromDate: '2026-12-01', toDate: '2026-12-22' }).map((t) => t.date)).toEqual([
      '2026-12-22',
      '2026-12-12',
      '2026-12-02',
    ]);
    expect(filter({ toDate: '2026-11-30' })).toHaveLength(1);
  });

  it('combines every filter', () => {
    const result = filter({
      payee: 'Mariana',
      minValue: 100000,
      maxValue: 1000000,
      fromDate: '2026-12-01',
      toDate: '2026-12-31',
    });
    expect(result.map((t) => t.value)).toEqual([250000, 640000]);
  });
});

describe('countActiveFilters', () => {
  it('counts payee, value and date groups', () => {
    expect(countActiveFilters(EMPTY_TRANSFER_FILTERS)).toBe(0);
    expect(
      countActiveFilters({
        payee: 'Mariana',
        minValue: 100000,
        maxValue: 1000000,
        fromDate: '2026-12-01',
        toDate: null,
      }),
    ).toBe(3);
    expect(countActiveFilters({ ...EMPTY_TRANSFER_FILTERS, payee: '   ' })).toBe(0);
  });
});
