const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (value: string): boolean => EMAIL_PATTERN.test(value.trim());

export const isNonEmpty = (value: string): boolean => value.trim().length > 0;

export const isPositiveAmount = (value: number): boolean => Number.isFinite(value) && value > 0;
