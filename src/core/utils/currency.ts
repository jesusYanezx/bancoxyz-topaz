import { CURRENCY_LOCALE } from '@/core/constants/app';

interface FormatCurrencyOptions {
  hideDecimals?: boolean;
}

export const formatCurrency = (
  value: number,
  currency: string,
  { hideDecimals = false }: FormatCurrencyOptions = {},
): string =>
  new Intl.NumberFormat(CURRENCY_LOCALE, {
    style: 'currency',
    currency,
    minimumFractionDigits: hideDecimals && Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);

const THOUSANDS_SEPARATOR = '.';
const DECIMAL_SEPARATOR = ',';

const groupThousands = (digits: string): string =>
  digits.replace(/\B(?=(\d{3})+(?!\d))/g, THOUSANDS_SEPARATOR);

export const formatAmountInput = (text: string, maxDecimals: number): string => {
  let source = text;
  if (
    maxDecimals > 0 &&
    source.endsWith(THOUSANDS_SEPARATOR) &&
    !source.includes(DECIMAL_SEPARATOR)
  ) {
    source = `${source.slice(0, -1)}${DECIMAL_SEPARATOR}`;
  }

  const cleaned = source.replace(/[^\d,]/g, '');
  const [integerRaw = '', ...decimalParts] = cleaned.split(DECIMAL_SEPARATOR);
  const integer = groupThousands(integerRaw.replace(/^0+(?=\d)/, ''));

  if (maxDecimals === 0 || decimalParts.length === 0) {
    return integer;
  }

  const decimals = decimalParts.join('').slice(0, maxDecimals);
  return `${integer || '0'}${DECIMAL_SEPARATOR}${decimals}`;
};

export const parseAmountInput = (text: string): number | null => {
  const normalized = text
    .split(THOUSANDS_SEPARATOR)
    .join('')
    .replace(DECIMAL_SEPARATOR, '.');
  if (normalized.length === 0 || normalized === '.') return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
};
