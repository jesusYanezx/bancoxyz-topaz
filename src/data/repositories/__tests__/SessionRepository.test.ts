import * as SecureStore from 'expo-secure-store';

import { STORAGE_KEYS } from '@/core/constants/app';
import { SessionRepository } from '@/data/repositories/SessionRepository';
import { apiClient } from '@/data/sources/api-client';

jest.mock('expo-secure-store', () => {
  const store = new Map<string, string>();
  return {
    getItemAsync: jest.fn((key: string) => Promise.resolve(store.get(key) ?? null)),
    setItemAsync: jest.fn((key: string, value: string) => {
      store.set(key, value);
      return Promise.resolve();
    }),
    deleteItemAsync: jest.fn((key: string) => {
      store.delete(key);
      return Promise.resolve();
    }),
  };
});

const session = {
  token: 'token-123',
  user: { id: 1, name: 'Laura Gómez', email: 'laura@correo.com' },
};

const authorizationHeader = async (): Promise<unknown> => {
  const handlers = (
    apiClient.interceptors.request as unknown as {
      handlers: { fulfilled: (config: { headers: Record<string, unknown> }) => unknown }[];
    }
  ).handlers;
  const config = { headers: {} as Record<string, unknown> };
  await handlers[0].fulfilled(config);
  return config.headers.Authorization;
};

describe('SessionRepository', () => {
  it('removes the stored token, user and bearer header on clearSession', async () => {
    const repository = new SessionRepository();
    await repository.saveSession(session);

    expect(await repository.getSession()).toEqual(session);
    expect(await authorizationHeader()).toBe('Bearer token-123');

    await repository.clearSession();

    expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith(STORAGE_KEYS.authToken);
    expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith(STORAGE_KEYS.authUser);
    expect(await SecureStore.getItemAsync(STORAGE_KEYS.authToken)).toBeNull();
    expect(await SecureStore.getItemAsync(STORAGE_KEYS.authUser)).toBeNull();
    expect(await repository.getSession()).toBeNull();
    expect(await authorizationHeader()).toBeUndefined();
  });
});
