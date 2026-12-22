import { AxiosError, AxiosHeaders, type AxiosResponse } from 'axios';

import { toAppError } from '@/data/sources/api-error';

const createAxiosError = (status?: number, data?: unknown): AxiosError => {
  const config = { headers: new AxiosHeaders() };
  const response = status
    ? ({ status, data, statusText: '', headers: {}, config } as AxiosResponse)
    : undefined;
  return new AxiosError('error', undefined, config, undefined, response);
};

describe('toAppError', () => {
  it('maps 401 responses to UNAUTHORIZED', () => {
    const error = toAppError(createAxiosError(401));
    expect(error.code).toBe('UNAUTHORIZED');
    expect(error.status).toBe(401);
  });

  it('maps 4xx responses to VALIDATION using the API message', () => {
    const error = toAppError(createAxiosError(400, { message: 'Datos inválidos' }));
    expect(error.code).toBe('VALIDATION');
    expect(error.message).toBe('Datos inválidos');
  });

  it('maps 5xx responses to SERVER', () => {
    expect(toAppError(createAxiosError(500)).code).toBe('SERVER');
  });

  it('maps requests without response to NETWORK', () => {
    expect(toAppError(createAxiosError()).code).toBe('NETWORK');
  });

  it('maps unknown errors to UNKNOWN', () => {
    expect(toAppError(new Error('boom')).code).toBe('UNKNOWN');
  });
});
