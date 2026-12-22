export const APP_NAME = 'BancoXYZ';

export const LOCALE = 'es-CO';

export const SUPPORTED_CURRENCIES = ['COP'] as const;

export type CurrencyCode = (typeof SUPPORTED_CURRENCIES)[number];

export const TRANSFER_CURRENCY: CurrencyCode = 'COP';

export const CURRENCY_NAMES: Record<CurrencyCode, string> = {
  COP: 'Peso colombiano',
};

export const isSupportedCurrency = (value: string): value is CurrencyCode =>
  (SUPPORTED_CURRENCIES as readonly string[]).includes(value);

export const STORAGE_KEYS = {
  authToken: 'bancoxyz.auth.token',
  authUser: 'bancoxyz.auth.user',
  balanceHidden: 'bancoxyz.prefs.balance-hidden',
} as const;

export const QUERY_KEYS = {
  balance: ['balance'],
  transferList: ['transfer-list'],
  balanceHidden: ['preferences', 'balance-hidden'],
} as const;
