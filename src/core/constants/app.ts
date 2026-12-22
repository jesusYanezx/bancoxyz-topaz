export const APP_NAME = 'BancoXYZ';

export const LOCALE = 'es-CO';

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
