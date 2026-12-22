import { create } from 'axios';

import { API_TIMEOUT } from '@/core/config/api';
import { env } from '@/core/config/env';
import { toAppError } from '@/data/sources/api-error';

let accessToken: string | null = null;
let unauthorizedHandler: (() => void) | null = null;

export const setAccessToken = (token: string | null): void => {
  accessToken = token;
};

export const setUnauthorizedHandler = (handler: (() => void) | null): void => {
  unauthorizedHandler = handler;
};

export const apiClient = create({
  baseURL: env.apiUrl,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const appError = toAppError(error);
    if (appError.code === 'UNAUTHORIZED' && accessToken) {
      unauthorizedHandler?.();
    }
    return Promise.reject(appError);
  },
);
