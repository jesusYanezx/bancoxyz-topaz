import { create } from 'zustand';

import { TRANSFER_CURRENCY } from '@/core/constants/app';
import { parseAmountInput } from '@/core/utils/currency';
import type { TransferReceipt, TransferRequest } from '@/domain/entities/Transfer';
import type { AppError } from '@/domain/errors/AppError';
import { useAuthStore } from '@/presentation/store/auth-store';

export interface TransferDraft {
  payeeDocument: string;
  amountText: string;
  date: string | null;
}

export type TransferOutcome =
  | { kind: 'success'; receipt: TransferReceipt }
  | { kind: 'failure'; request: TransferRequest; error: AppError };

interface TransferFlowState {
  draft: TransferDraft;
  draftVersion: number;
  outcome: TransferOutcome | null;
  updateDraft: (changes: Partial<TransferDraft>) => void;
  resetDraft: () => void;
  setOutcome: (outcome: TransferOutcome) => void;
  clearOutcome: () => void;
  reset: () => void;
}

export const EMPTY_TRANSFER_DRAFT: TransferDraft = {
  payeeDocument: '',
  amountText: '',
  date: null,
};

export const toTransferRequest = (draft: TransferDraft): TransferRequest | null => {
  const value = parseAmountInput(draft.amountText);
  if (value === null || !draft.date) return null;
  return {
    value,
    currency: TRANSFER_CURRENCY,
    payeeDocument: draft.payeeDocument.trim(),
    date: draft.date,
  };
};

export const useTransferStore = create<TransferFlowState>()((set) => ({
  draft: EMPTY_TRANSFER_DRAFT,
  draftVersion: 0,
  outcome: null,
  updateDraft: (changes) => set((state) => ({ draft: { ...state.draft, ...changes } })),
  resetDraft: () =>
    set((state) => ({ draft: EMPTY_TRANSFER_DRAFT, draftVersion: state.draftVersion + 1 })),
  setOutcome: (outcome) => set({ outcome }),
  clearOutcome: () => set({ outcome: null }),
  reset: () =>
    set((state) => ({
      draft: EMPTY_TRANSFER_DRAFT,
      draftVersion: state.draftVersion + 1,
      outcome: null,
    })),
}));

useAuthStore.subscribe((state, previous) => {
  if (previous.status === 'authenticated' && state.status !== 'authenticated') {
    useTransferStore.getState().reset();
  }
});
