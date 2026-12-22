import { LOCALE } from '@/core/constants/app';

export const formatCurrency = (value: number, currency: string): string =>
  new Intl.NumberFormat(LOCALE, {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value);
