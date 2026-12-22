import { formatAmountInput, parseAmountInput } from '@/core/utils/currency';

describe('formatAmountInput', () => {
  it.each([
    ['250000', 0, '250.000'],
    ['250.0001', 0, '2.500.001'],
    ['0012', 0, '12'],
    ['12a3', 0, '123'],
    ['', 0, ''],
    ['120,5', 2, '120,5'],
    ['1200,567', 2, '1.200,56'],
    ['1.200.', 2, '1.200,'],
    [',5', 2, '0,5'],
    ['120,5', 0, '120'],
  ])('formats %p with %p decimals as %p', (text, decimals, expected) => {
    expect(formatAmountInput(text, decimals)).toBe(expected);
  });
});

describe('parseAmountInput', () => {
  it.each([
    ['250.000', 250000],
    ['1.200,56', 1200.56],
    ['120,', 120],
    ['', null],
  ])('parses %p as %p', (text, expected) => {
    expect(parseAmountInput(text)).toBe(expected);
  });
});
