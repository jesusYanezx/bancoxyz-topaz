import {
  assertTransferSucceeded,
  toTransferRequestDto,
  TRANSFER_REJECTED_MESSAGE,
} from '@/data/mappers/transferMapper';

describe('toTransferRequestDto', () => {
  it('maps the request to the API contract', () => {
    expect(
      toTransferRequestDto({
        value: 250000,
        currency: 'COP',
        payeeDocument: '1020456789',
        date: '2026-12-24',
      }),
    ).toEqual({
      value: 250000,
      currency: 'COP',
      payeerDocument: '1020456789',
      transferDate: '2026-12-24',
    });
  });
});

describe('assertTransferSucceeded', () => {
  it('accepts a success status', () => {
    expect(() => assertTransferSucceeded({ status: 'success' })).not.toThrow();
  });

  it('throws a VALIDATION error for an error status', () => {
    expect(() => assertTransferSucceeded({ status: 'error' })).toThrow(
      expect.objectContaining({ code: 'VALIDATION', message: TRANSFER_REJECTED_MESSAGE }),
    );
  });

  it.each([null, {}, { status: 'pending' }, 'success'])(
    'throws a SERVER error for the response %p',
    (data) => {
      expect(() => assertTransferSucceeded(data)).toThrow(
        expect.objectContaining({ code: 'SERVER' }),
      );
    },
  );
});
