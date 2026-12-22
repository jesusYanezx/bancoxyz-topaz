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

export interface TransferRequest {
  value: number;
  currency: string;
  payeeDocument: string;
  date: string;
}

export type TransferStatus = 'completed' | 'scheduled';

export interface TransferReceipt extends TransferRequest {
  status: TransferStatus;
}

export const getStatusForDate = (date: string, today: string): TransferStatus =>
  date > today ? 'scheduled' : 'completed';

export const getTransferStatus = (transfer: Transfer, today: string): TransferStatus =>
  getStatusForDate(transfer.date, today);

export const sortTransfersByDateDesc = (transfers: readonly Transfer[]): Transfer[] =>
  [...transfers].sort((a, b) => b.date.localeCompare(a.date));
