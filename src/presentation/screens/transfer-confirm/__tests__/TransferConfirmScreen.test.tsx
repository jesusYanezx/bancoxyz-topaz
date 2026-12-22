import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { toIsoDate } from '@/core/utils/date';
import { AppError } from '@/domain/errors/AppError';
import TransferConfirmScreen from '@/presentation/screens/transfer-confirm';
import { EMPTY_TRANSFER_DRAFT, useTransferStore } from '@/presentation/store/transfer-store';

const mockExecute = jest.fn();
const mockReplace = jest.fn();
const mockBack = jest.fn();

jest.mock('@/di/container', () => ({
  container: {
    makeTransfer: { execute: (...args: unknown[]) => mockExecute(...args) },
  },
}));

jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace, back: mockBack }),
  Redirect: ({ href }: { href: string }) => {
    const { Text } = jest.requireActual('react-native');
    return <Text>{`redirect:${href}`}</Text>;
  },
  Stack: { Screen: () => null },
}));

const tomorrow = (() => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return toIsoDate(date);
})();

const draft = {
  ...EMPTY_TRANSFER_DRAFT,
  payeeDocument: '1020456789',
  amountText: '250.000',
  date: tomorrow,
};

const request = { value: 250000, currency: 'COP', payeeDocument: '1020456789', date: tomorrow };

const renderWithClient = (ui: ReactElement) => {
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: false, gcTime: Infinity } },
  });
  return render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 0, left: 0, right: 0, bottom: 0 },
      }}>
      <QueryClientProvider client={client}>{ui}</QueryClientProvider>
    </SafeAreaProvider>,
  );
};

describe('TransferConfirmScreen', () => {
  beforeEach(() => {
    mockExecute.mockReset();
    mockReplace.mockReset();
    mockBack.mockReset();
    useTransferStore.setState({ draft, outcome: null });
  });

  it('shows the transfer details', async () => {
    await renderWithClient(<TransferConfirmScreen />);

    expect(screen.getByText('Confirma tu transferencia')).toBeTruthy();
    expect(screen.getByText('$ 250.000,00')).toBeTruthy();
    expect(screen.getByText('COP · Peso colombiano')).toBeTruthy();
    expect(screen.getByText('1.020.456.789')).toBeTruthy();
    expect(screen.getByText('Fecha programada')).toBeTruthy();
    expect(screen.getByText('Futura')).toBeTruthy();
  });

  it('redirects to the form when the draft is incomplete', async () => {
    useTransferStore.setState({ draft: EMPTY_TRANSFER_DRAFT });
    await renderWithClient(<TransferConfirmScreen />);
    expect(screen.getByText('redirect:/transfer')).toBeTruthy();
  });

  it('confirms, stores the receipt, clears the draft and shows the result', async () => {
    mockExecute.mockResolvedValue({ ...request, status: 'scheduled' });
    await renderWithClient(<TransferConfirmScreen />);

    await fireEvent.press(screen.getByText('Confirmar transferencia'));

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/transfer/result'));
    expect(mockExecute).toHaveBeenCalledWith(request);
    expect(useTransferStore.getState().outcome).toEqual({
      kind: 'success',
      receipt: { ...request, status: 'scheduled' },
    });
    expect(useTransferStore.getState().draft).toEqual(EMPTY_TRANSFER_DRAFT);
  });

  it('keeps the draft and stores the failure when the transfer fails', async () => {
    const error = new AppError('NETWORK', 'Sin conexión');
    mockExecute.mockRejectedValue(error);
    await renderWithClient(<TransferConfirmScreen />);

    await fireEvent.press(screen.getByText('Confirmar transferencia'));

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/transfer/result'));
    expect(useTransferStore.getState().outcome).toEqual({ kind: 'failure', request, error });
    expect(useTransferStore.getState().draft).toEqual(draft);
  });

  it('does not show a result when the session expired', async () => {
    mockExecute.mockRejectedValue(new AppError('UNAUTHORIZED', 'Sesión expirada', 401));
    await renderWithClient(<TransferConfirmScreen />);

    await fireEvent.press(screen.getByText('Confirmar transferencia'));

    await waitFor(() => expect(mockExecute).toHaveBeenCalled());
    expect(mockReplace).not.toHaveBeenCalled();
    expect(useTransferStore.getState().outcome).toBeNull();
  });

  it('goes back to edit the data', async () => {
    await renderWithClient(<TransferConfirmScreen />);
    await fireEvent.press(screen.getByText('Editar datos'));
    expect(mockBack).toHaveBeenCalled();
  });
});
