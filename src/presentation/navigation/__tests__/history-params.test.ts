import { EMPTY_TRANSFER_FILTERS } from '@/domain/entities/TransferFilters';
import { parseHistoryParams, toHistoryParams } from '@/presentation/navigation/history-params';

describe('history params', () => {
  it('round-trips filters through the URL params', () => {
    const filters = {
      payee: 'Mariana ',
      minValue: 100000,
      maxValue: 1000000,
      fromDate: '2026-12-01',
      toDate: '2026-12-31',
    };
    const params = toHistoryParams(filters);
    expect(params).toEqual({
      q: 'Mariana ',
      min: '100000',
      max: '1000000',
      from: '2026-12-01',
      to: '2026-12-31',
    });
    expect(parseHistoryParams(params)).toEqual(filters);
  });

  it('serializes empty filters as empty strings', () => {
    expect(toHistoryParams(EMPTY_TRANSFER_FILTERS)).toEqual({
      q: '',
      min: '',
      max: '',
      from: '',
      to: '',
    });
  });

  it('ignores missing and malformed values', () => {
    expect(parseHistoryParams({})).toEqual(EMPTY_TRANSFER_FILTERS);
    expect(
      parseHistoryParams({ min: '-5', max: '1.000', from: '01/12/2026', to: ['2026-12-31', 'x'] }),
    ).toEqual({ ...EMPTY_TRANSFER_FILTERS, toDate: '2026-12-31' });
  });
});
