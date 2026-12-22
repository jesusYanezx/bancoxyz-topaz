import { LOCALE } from '@/core/constants/app';

interface FormatCurrencyOptions {
  hideDecimals?: boolean;
}

export const formatCurrency = (
  value: number,
  currency: string,
  { hideDecimals = false }: FormatCurrencyOptions = {},
): string =>
  new Intl.NumberFormat(LOCALE, {
    style: 'currency',
    currency,
    minimumFractionDigits: hideDecimals && Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
