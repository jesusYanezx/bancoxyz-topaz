import {
  hasTransferErrors,
  TRANSFER_MESSAGES,
  validateTransfer,
  type TransferDraftInput,
} from '@/domain/validators/transferValidator';

const TODAY = '2026-12-22';

const input = (overrides: Partial<TransferDraftInput> = {}): TransferDraftInput => ({
  payeeDocument: '1020456789',
  value: 250000,
  currency: 'COP',
  date: '2026-12-24',
  ...overrides,
});

describe('validateTransfer', () => {
  it('accepts a valid transfer', () => {
    expect(hasTransferErrors(validateTransfer(input(), { today: TODAY }))).toBe(false);
  });

  it('accepts a transfer for today', () => {
    expect(validateTransfer(input({ date: TODAY }), { today: TODAY })).toEqual({});
  });

  it('reports required fields', () => {
    const errors = validateTransfer(input({ payeeDocument: '', value: null, date: null }), {
      today: TODAY,
    });
    expect(errors).toEqual({
      payeeDocument: TRANSFER_MESSAGES.documentRequired,
      value: TRANSFER_MESSAGES.valueRequired,
      date: TRANSFER_MESSAGES.dateRequired,
    });
  });

  it.each(['12345', '12345678901', '10204A', '1020 456'])(
    'rejects the document %s',
    (payeeDocument) => {
      expect(validateTransfer(input({ payeeDocument }), { today: TODAY }).payeeDocument).toBe(
        TRANSFER_MESSAGES.documentInvalid,
      );
    },
  );

  it.each([0, -10, Number.NaN])('rejects the value %s', (value) => {
    expect(validateTransfer(input({ value }), { today: TODAY }).value).toBe(
      TRANSFER_MESSAGES.valueRequired,
    );
  });

  it('rejects a value above the available balance in the same currency', () => {
    const errors = validateTransfer(input({ value: 15000000 }), {
      today: TODAY,
      balance: { amount: 12480350, currency: 'COP' },
    });
    expect(errors.value).toBe(TRANSFER_MESSAGES.valueExceedsBalance);
  });

  it.each(['USD', 'EUR'])('rejects the currency %s', (currency) => {
    expect(validateTransfer(input({ currency }), { today: TODAY }).currency).toBe(
      TRANSFER_MESSAGES.currencyInvalid,
    );
  });

  it('rejects past dates', () => {
    expect(validateTransfer(input({ date: '2026-12-20' }), { today: TODAY }).date).toBe(
      TRANSFER_MESSAGES.datePast,
    );
  });

  it.each(['24/12/2026', '2026-02-30', '2026-13-01'])('rejects the date %s', (date) => {
    expect(validateTransfer(input({ date }), { today: TODAY }).date).toBe(
      TRANSFER_MESSAGES.dateInvalid,
    );
  });
});
