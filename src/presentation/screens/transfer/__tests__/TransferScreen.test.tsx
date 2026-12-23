import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { toIsoDate } from '@/core/utils/date';
import { getTransferErrorMessage } from '@/presentation/formatters/validation';
import TransferScreen from '@/presentation/screens/transfer';
import { EMPTY_TRANSFER_DRAFT, useTransferStore } from '@/presentation/store/transfer-store';

const mockGetBalance = jest.fn();
const mockPush = jest.fn();

jest.mock('@/di/container', () => ({
  container: {
    getAccountBalance: { execute: () => mockGetBalance() },
  },
}));

jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush }),
}));

const addDays = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
};

const renderWithClient = (ui: ReactElement) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
};

describe('TransferScreen', () => {
  beforeEach(() => {
    mockPush.mockReset();
    mockGetBalance.mockReset();
    mockGetBalance.mockResolvedValue({ amount: 12480350, currency: 'COP' });
    useTransferStore.setState({ draft: EMPTY_TRANSFER_DRAFT, outcome: null });
  });

  it('shows required errors when continuing with empty fields', async () => {
    await renderWithClient(<TransferScreen />);

    await fireEvent.press(screen.getByText('Continuar'));

    expect(await screen.findByText(getTransferErrorMessage('documentRequired')!)).toBeTruthy();
    expect(screen.getByText(getTransferErrorMessage('valueRequired')!)).toBeTruthy();
    expect(screen.getByText(getTransferErrorMessage('dateRequired')!)).toBeTruthy();
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('keeps only digits in the document and formats the amount', async () => {
    await renderWithClient(<TransferScreen />);

    await fireEvent.changeText(screen.getByLabelText('Documento del destinatario'), '10a20-45');
    await fireEvent.changeText(screen.getByLabelText('Valor a transferir'), '250000');

    expect(useTransferStore.getState().draft.payeeDocument).toBe('102045');
    expect(screen.getByDisplayValue('250.000')).toBeTruthy();
  });

  it('shows the balance error when the value exceeds the available balance', async () => {
    useTransferStore.setState({
      draft: { ...EMPTY_TRANSFER_DRAFT, payeeDocument: '1020456789', amountText: '15.000.000', date: addDays(2) },
    });
    await renderWithClient(<TransferScreen />);
    await screen.findByText('Disponible: $ 12.480.350,00 COP');

    await fireEvent.press(screen.getByText('Continuar'));

    expect(await screen.findByText(getTransferErrorMessage('valueExceedsBalance')!)).toBeTruthy();
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('shows the summary for a scheduled transfer and continues to the confirmation', async () => {
    useTransferStore.setState({
      draft: { ...EMPTY_TRANSFER_DRAFT, payeeDocument: '1020456789', amountText: '250.000', date: addDays(2) },
    });
    await renderWithClient(<TransferScreen />);

    expect(await screen.findByText('Transferencia programada')).toBeTruthy();
    expect(screen.getByText('Resumen')).toBeTruthy();
    expect(screen.getByText('1.020.456.789')).toBeTruthy();
    expect(screen.getByText('$ 250.000,00 COP')).toBeTruthy();

    await fireEvent.press(screen.getByText('Continuar'));

    await waitFor(() => expect(mockPush).toHaveBeenCalledWith('/transfer/confirm'));
  });

  it('clears validation errors after the draft is reset by a completed transfer', async () => {
    useTransferStore.setState({
      draft: { ...EMPTY_TRANSFER_DRAFT, payeeDocument: '1020456789', amountText: '250.000', date: addDays(2) },
    });
    await renderWithClient(<TransferScreen />);
    await fireEvent.press(screen.getByText('Continuar'));
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith('/transfer/confirm'));

    await act(async () => useTransferStore.getState().resetDraft());

    expect(screen.queryByText(getTransferErrorMessage('documentRequired')!)).toBeNull();
    expect(screen.queryByText(getTransferErrorMessage('valueRequired')!)).toBeNull();
    expect(screen.queryByText(getTransferErrorMessage('dateRequired')!)).toBeNull();
  });

  it('only offers Colombian pesos', async () => {
    await renderWithClient(<TransferScreen />);

    await fireEvent.changeText(screen.getByLabelText('Valor a transferir'), '120,50');

    expect(screen.queryByText('USD')).toBeNull();
    expect(screen.getByText('COP')).toBeTruthy();
    expect(useTransferStore.getState().draft.amountText).toBe('120');
  });
});
