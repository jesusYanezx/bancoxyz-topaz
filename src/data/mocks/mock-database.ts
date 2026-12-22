import type { TransferItemDto } from '@/data/dto/TransferListResponseDto';
import { createMockUsers, MOCK_EXPIRED_TOKEN, MOCK_PAYEERS, type MockUser } from '@/data/mocks/mock-data';

export interface MockDatabase {
  findUserByCredentials(email: string, password: string): MockUser | null;
  findUserByToken(token: string): MockUser | null;
  addTransfer(user: MockUser, transfer: TransferItemDto, debit: boolean): void;
  findPayeerName(document: string): string;
}

export const createMockDatabase = (): MockDatabase => {
  const users = createMockUsers();

  return {
    findUserByCredentials: (email, password) =>
      users.find(
        (user) => user.email.toLowerCase() === email.trim().toLowerCase() && user.password === password,
      ) ?? null,

    findUserByToken: (token) =>
      token === MOCK_EXPIRED_TOKEN ? null : (users.find((user) => user.token === token) ?? null),

    addTransfer: (user, transfer, debit) => {
      user.transfers = [transfer, ...user.transfers];
      if (debit) {
        user.accountBalance -= transfer.value;
      }
    },

    findPayeerName: (document) =>
      MOCK_PAYEERS.find((payeer) => payeer.document === document)?.name ?? `Destinatario ${document}`,
  };
};
