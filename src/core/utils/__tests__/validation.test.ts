import { isNonEmpty, isPositiveAmount, isValidEmail } from '@/core/utils/validation';

describe('validation utils', () => {
  it('validates email addresses', () => {
    expect(isValidEmail('user@bancoxyz.com')).toBe(true);
    expect(isValidEmail(' user@bancoxyz.com ')).toBe(true);
    expect(isValidEmail('user@bancoxyz')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });

  it('validates non empty values', () => {
    expect(isNonEmpty('abc')).toBe(true);
    expect(isNonEmpty('   ')).toBe(false);
  });

  it('validates positive amounts', () => {
    expect(isPositiveAmount(100)).toBe(true);
    expect(isPositiveAmount(0)).toBe(false);
    expect(isPositiveAmount(-5)).toBe(false);
    expect(isPositiveAmount(Number.NaN)).toBe(false);
  });
});
