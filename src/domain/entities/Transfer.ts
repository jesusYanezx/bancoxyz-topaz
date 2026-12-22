export interface Payee {
  document: string;
  name: string;
}

export interface Transfer {
  value: number;
  date: string;
  currency: string;
  payee: Payee;
}

export type TransferStatus = 'completed' | 'scheduled';

export const getTransferStatus = (transfer: Transfer, today: string): TransferStatus =>
  transfer.date > today ? 'scheduled' : 'completed';

export const sortTransfersByDateDesc = (transfers: readonly Transfer[]): Transfer[] =>
  [...transfers].sort((a, b) => b.date.localeCompare(a.date));
