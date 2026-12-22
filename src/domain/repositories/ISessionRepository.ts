export interface ISessionRepository {
  getToken(): Promise<string | null>;
  saveToken(token: string): Promise<void>;
  clearToken(): Promise<void>;
  onSessionExpired(listener: () => void): () => void;
}
