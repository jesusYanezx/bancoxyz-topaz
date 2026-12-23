import { useRouter } from 'expo-router';
import { useState } from 'react';

import { TRANSFER_CURRENCY } from '@/core/constants/app';
import { formatAmountInput, parseAmountInput } from '@/core/utils/currency';
import { toIsoDate } from '@/core/utils/date';
import {
  hasTransferErrors,
  PAYEE_DOCUMENT_MAX_LENGTH,
  validateTransfer,
  type TransferErrors,
  type TransferField,
} from '@/domain/validators/transferValidator';
import { useBalance } from '@/presentation/hooks/useBalance';
import { useTransferStore } from '@/presentation/store/transfer-store';

const AMOUNT_DECIMALS = 0;

type TouchedFields = Partial<Record<TransferField, boolean>>;

export function useTransferForm() {
  const router = useRouter();
  const balance = useBalance();
  const draft = useTransferStore((state) => state.draft);
  const draftVersion = useTransferStore((state) => state.draftVersion);
  const updateDraft = useTransferStore((state) => state.updateDraft);
  const [touched, setTouched] = useState<TouchedFields>({});
  const [submitted, setSubmitted] = useState(false);
  const [validating, setValidating] = useState(false);
  const [formVersion, setFormVersion] = useState(draftVersion);

  if (formVersion !== draftVersion) {
    setFormVersion(draftVersion);
    setTouched({});
    setSubmitted(false);
  }

  const today = toIsoDate(new Date());
  const value = parseAmountInput(draft.amountText);
  const input = { ...draft, currency: TRANSFER_CURRENCY, value };
  const errors = validateTransfer(input, { today, balance: balance.data });
  const isValid = !hasTransferErrors(errors);

  const visibleErrors: TransferErrors = Object.fromEntries(
    Object.entries(errors).filter(([field]) => submitted || touched[field as TransferField]),
  );
  const hasVisibleErrors = hasTransferErrors(visibleErrors);

  const touch = (field: TransferField) => setTouched((current) => ({ ...current, [field]: true }));

  const setPayeeDocument = (text: string) =>
    updateDraft({ payeeDocument: text.replace(/\D/g, '').slice(0, PAYEE_DOCUMENT_MAX_LENGTH) });

  const setAmountText = (text: string) =>
    updateDraft({ amountText: formatAmountInput(text, AMOUNT_DECIMALS) });

  const setDate = (date: string) => {
    updateDraft({ date });
    touch('date');
  };

  const submit = async () => {
    setSubmitted(true);
    if (!isValid) return;

    setValidating(true);
    const refreshed = await balance.refetch();
    setValidating(false);

    const latestErrors = validateTransfer(input, { today, balance: refreshed.data ?? balance.data });
    if (hasTransferErrors(latestErrors)) return;

    router.push('/transfer/confirm');
  };

  return {
    draft,
    currency: TRANSFER_CURRENCY,
    value,
    today,
    balance: balance.data,
    errors: visibleErrors,
    isValid,
    canSubmit: !hasVisibleErrors && !validating,
    validating,
    touch,
    setPayeeDocument,
    setAmountText,
    setDate,
    submit,
  };
}
