export interface IPreferencesRepository {
  getBalanceHidden(): Promise<boolean>;
  setBalanceHidden(hidden: boolean): Promise<void>;
}
