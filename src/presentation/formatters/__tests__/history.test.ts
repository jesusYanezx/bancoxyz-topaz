import { formatDateRange } from '@/core/utils/date';
import { EMPTY_TRANSFER_FILTERS } from '@/domain/entities/TransferFilters';
import {
  getFilterChips,
  getHistorySubtitle,
  toHistorySections,
} from '@/presentation/formatters/history';

const transfer = (name: string, date: string) => ({
  value: 100000,
  date,
  currency: 'COP',
  payee: { name, document: '1020304050' },
});

describe('toHistorySections', () => {
  it('splits scheduled and completed transfers', () => {
    const sections = toHistorySections(
      [
        transfer('Futura lejana', '2026-12-30'),
        transfer('Futura cercana', '2026-12-24'),
        transfer('Hoy', '2026-12-22'),
        transfer('Pasada', '2026-12-10'),
      ],
      '2026-12-22',
    );

    expect(sections.map((section) => section.title)).toEqual(['Programadas', 'Realizadas']);
    expect(sections[0].data.map((row) => row.name)).toEqual(['Futura cercana', 'Futura lejana']);
    expect(sections[0].data[0].meta).toBe('Se ejecuta el 24 dic 2026');
    expect(sections[1].data.map((row) => row.meta)).toEqual(['Hoy', '10 dic 2026']);
  });

  it('omits empty sections', () => {
    expect(toHistorySections([transfer('Pasada', '2026-12-10')], '2026-12-22')).toHaveLength(1);
    expect(toHistorySections([], '2026-12-22')).toEqual([]);
  });
});

const normalizeSpaces = (chips: { key: string; label: string }[]) =>
  chips.map((chip) => ({ ...chip, label: chip.label.replace(/\u00a0/g, ' ') }));

describe('getFilterChips', () => {
  it('builds one chip per active filter group', () => {
    expect(
      normalizeSpaces(
        getFilterChips({
          payee: ' Mariana ',
        minValue: 100000,
        maxValue: 1000000,
        fromDate: '2026-12-01',
          toDate: '2026-12-31',
        }),
      ),
    ).toEqual([
      { key: 'payee', label: 'Mariana' },
      { key: 'value', label: '$ 100.000 – $ 1.000.000' },
      { key: 'date', label: '1 – 31 dic' },
    ]);
  });

  it('describes open ranges', () => {
    expect(
      normalizeSpaces(
        getFilterChips({ ...EMPTY_TRANSFER_FILTERS, minValue: 50000, toDate: '2026-12-31' }),
      ),
    ).toEqual([
      { key: 'value', label: 'Desde $ 50.000' },
      { key: 'date', label: 'Hasta 31 dic 2026' },
    ]);
  });
});

describe('formatDateRange', () => {
  it.each([
    ['2026-12-01', '2026-12-31', '1 – 31 dic'],
    ['2026-11-25', '2026-12-05', '25 nov – 5 dic'],
    ['2026-12-20', '2027-01-05', '20 dic 2026 – 5 ene 2027'],
  ])('formats %s to %s as %s', (from, to, expected) => {
    expect(formatDateRange(from, to)).toBe(expected);
  });
});

describe('getHistorySubtitle', () => {
  it('pluralizes counts', () => {
    expect(getHistorySubtitle(7, false)).toBe('7 movimientos');
    expect(getHistorySubtitle(1, false)).toBe('1 movimiento');
    expect(getHistorySubtitle(2, true)).toBe('2 resultados con los filtros aplicados');
    expect(getHistorySubtitle(1, true)).toBe('1 resultado con los filtros aplicados');
  });
});
