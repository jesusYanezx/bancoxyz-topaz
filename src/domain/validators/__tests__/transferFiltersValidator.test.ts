import { EMPTY_TRANSFER_FILTERS } from '@/domain/entities/TransferFilters';
import {
  TRANSFER_FILTERS_MESSAGES,
  validateTransferFilters,
} from '@/domain/validators/transferFiltersValidator';

describe('validateTransferFilters', () => {
  it('accepts empty and consistent ranges', () => {
    expect(validateTransferFilters(EMPTY_TRANSFER_FILTERS)).toEqual({});
    expect(
      validateTransferFilters({
        ...EMPTY_TRANSFER_FILTERS,
        minValue: 100,
        maxValue: 100,
        fromDate: '2026-12-01',
        toDate: '2026-12-01',
      }),
    ).toEqual({});
  });

  it('rejects inverted ranges', () => {
    expect(
      validateTransferFilters({
        ...EMPTY_TRANSFER_FILTERS,
        minValue: 500,
        maxValue: 100,
        fromDate: '2026-12-31',
        toDate: '2026-12-01',
      }),
    ).toEqual({
      maxValue: TRANSFER_FILTERS_MESSAGES.valueRange,
      toDate: TRANSFER_FILTERS_MESSAGES.dateRange,
    });
  });
});
