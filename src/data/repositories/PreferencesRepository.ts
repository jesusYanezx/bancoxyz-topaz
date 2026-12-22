import { STORAGE_KEYS } from '@/core/constants/app';
import { secureStorage } from '@/data/sources/secure-storage';
import type { IPreferencesRepository } from '@/domain/repositories/IPreferencesRepository';

const TRUE_VALUE = 'true';

export class PreferencesRepository implements IPreferencesRepository {
  async getBalanceHidden(): Promise<boolean> {
    const value = await secureStorage.get(STORAGE_KEYS.balanceHidden);
    return value === TRUE_VALUE;
  }

  async setBalanceHidden(hidden: boolean): Promise<void> {
    if (hidden) {
      await secureStorage.set(STORAGE_KEYS.balanceHidden, TRUE_VALUE);
      return;
    }
    await secureStorage.remove(STORAGE_KEYS.balanceHidden);
  }
}
