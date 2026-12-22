import type { AxiosRequestConfig } from 'axios';

import type { MockDatabase } from '@/data/mocks/mock-database';
import type { MockUser } from '@/data/mocks/mock-data';

export type MockReply = [number, unknown?];

const BEARER_PREFIX = 'Bearer ';
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const parseBody = (config: AxiosRequestConfig): Record<string, unknown> => {
  const { data } = config;
  if (typeof data === 'string') {
    try {
      const parsed: unknown = JSON.parse(data);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return data && typeof data === 'object' ? (data as Record<string, unknown>) : {};
};

const readAuthorization = (config: AxiosRequestConfig): string | null => {
  const headers = config.headers as Record<string, unknown> | undefined;
  const value = headers?.Authorization ?? headers?.authorization;
  return typeof value === 'string' ? value : null;
};

export const authenticate = (config: AxiosRequestConfig, db: MockDatabase): MockUser | null => {
  const authorization = readAuthorization(config);
  if (!authorization?.startsWith(BEARER_PREFIX)) return null;
  return db.findUserByToken(authorization.slice(BEARER_PREFIX.length));
};

export const toIsoDate = (date: Date): string => {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
};

export const isValidIsoDate = (value: string): boolean => {
  if (!ISO_DATE_PATTERN.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};
