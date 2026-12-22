import type MockAdapter from 'axios-mock-adapter';

import { API_ENDPOINTS } from '@/core/config/api';
import type { TransferRequestDto } from '@/data/dto/TransferRequestDto';
import type { TransferListResponseDto } from '@/data/dto/TransferListResponseDto';
import type { TransferResponseDto } from '@/data/dto/TransferResponseDto';
import type { MockDatabase } from '@/data/mocks/mock-database';
import type { MockUser } from '@/data/mocks/mock-data';
import {
  authenticate,
  isValidIsoDate,
  parseBody,
  toIsoDate,
  type MockReply,
} from '@/data/mocks/mock-utils';

const DOCUMENT_PATTERN = /^\d{6,10}$/;

const ERROR_RESPONSE: TransferResponseDto = { status: 'error' };

const parseTransferRequest = (body: Record<string, unknown>): TransferRequestDto | null => {
  const { value, currency, payeerDocument, transferDate } = body;
  if (
    typeof value !== 'number' ||
    typeof currency !== 'string' ||
    typeof payeerDocument !== 'string' ||
    typeof transferDate !== 'string'
  ) {
    return null;
  }
  return { value, currency, payeerDocument, transferDate };
};

const isValidTransfer = (request: TransferRequestDto, user: MockUser, today: string): boolean =>
  Number.isFinite(request.value) &&
  request.value > 0 &&
  request.currency === user.currency &&
  DOCUMENT_PATTERN.test(request.payeerDocument) &&
  isValidIsoDate(request.transferDate) &&
  request.transferDate >= today;

export const registerTransferHandlers = (mock: MockAdapter, db: MockDatabase): void => {
  mock.onPost(API_ENDPOINTS.transfer).reply((config): MockReply => {
    const user = authenticate(config, db);
    if (!user) {
      return [401];
    }

    const request = parseTransferRequest(parseBody(config));
    const today = toIsoDate(new Date());

    if (!request || !isValidTransfer(request, user, today)) {
      return [400, ERROR_RESPONSE];
    }

    const isImmediate = request.transferDate === today;
    if (isImmediate && request.value > user.accountBalance) {
      return [400, ERROR_RESPONSE];
    }

    db.addTransfer(
      user,
      {
        value: request.value,
        date: request.transferDate,
        currency: request.currency,
        payeer: {
          document: request.payeerDocument,
          name: db.findPayeerName(request.payeerDocument),
        },
      },
      isImmediate,
    );

    const response: TransferResponseDto = { status: 'success' };
    return [200, response];
  });

  mock.onGet(API_ENDPOINTS.transferList).reply((config): MockReply => {
    const user = authenticate(config, db);
    if (!user) {
      return [401];
    }

    const response: TransferListResponseDto = user.transfers.map((transfer) => ({
      ...transfer,
      payeer: { ...transfer.payeer },
    }));
    return [200, response];
  });
};
