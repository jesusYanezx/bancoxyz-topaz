import { formatCurrency } from '@/core/utils/currency';
import { formatDate, formatLongDate, parseIsoDate, toIsoDate } from '@/core/utils/date';

const normalize = (value: string) => value.replace(/\s/g, ' ');

describe('date utils', () => {
  it('parses ISO dates in local time', () => {
    const date = parseIsoDate('2026-12-18');
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(11);
    expect(date.getDate()).toBe(18);
  });

  it('serializes dates as YYYY-MM-DD', () => {
    expect(toIsoDate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('formats short and long dates', () => {
    expect(normalize(formatDate('2026-12-18'))).toBe('18 dic 2026');
    expect(formatLongDate('2026-12-21')).toBe('Lunes, 21 de diciembre');
  });
});

describe('formatCurrency', () => {
  it('keeps two decimals by default', () => {
    expect(normalize(formatCurrency(12480350, 'COP'))).toBe('$ 12.480.350,00');
  });

  it('hides decimals for whole amounts when requested', () => {
    expect(normalize(formatCurrency(250000, 'COP', { hideDecimals: true }))).toBe('$ 250.000');
    expect(normalize(formatCurrency(120.5, 'COP', { hideDecimals: true }))).toBe('$ 120,50');
  });
});
