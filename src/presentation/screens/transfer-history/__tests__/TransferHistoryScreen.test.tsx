import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { toIsoDate } from '@/core/utils/date';
import { AppError } from '@/domain/errors/AppError';
import TransferHistoryScreen from '@/presentation/screens/transfer-history';

const mockGetHistory = jest.fn();
const mockPush = jest.fn();
const mockNavigate = jest.fn();
const mockSetParams = jest.fn();
let mockParams: Record<string, string> = {};

jest.mock('@/di/container', () => ({
  container: {
    getTransferHistory: { execute: () => mockGetHistory() },
    filterTransfers: new (jest.requireActual('@/domain/use-cases/FilterTransfers').FilterTransfers)(),
  },
}));

jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, navigate: mockNavigate, setParams: mockSetParams }),
  useLocalSearchParams: () => mockParams,
}));

const addDays = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
};

const transfers = [
  { value: 250000, date: addDays(2), currency: 'COP', payee: { name: 'Mariana López', document: '52123456' } },
  { value: 180000, date: addDays(0), currency: 'COP', payee: { name: 'Carlos Ramírez', document: '1020304050' } },
  { value: 640000, date: addDays(-10), currency: 'COP', payee: { name: 'Mariana López', document: '52123456' } },
];

const renderWithClient = (ui: ReactElement) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
};

describe('TransferHistoryScreen', () => {
  beforeEach(() => {
    mockParams = {};
    mockGetHistory.mockReset();
    mockPush.mockReset();
    mockNavigate.mockReset();
    mockSetParams.mockReset();
  });

  it('groups transfers into scheduled and completed sections', async () => {
    mockGetHistory.mockResolvedValue(transfers);
    await renderWithClient(<TransferHistoryScreen />);

    expect(await screen.findByText('3 movimientos')).toBeTruthy();
    expect(screen.getByText('Programadas')).toBeTruthy();
    expect(screen.getByText('Realizadas')).toBeTruthy();
    expect(screen.getByText(/Se ejecuta el/)).toBeTruthy();
    expect(screen.getByText('Hoy')).toBeTruthy();
  });

  it('stores the search in the URL params', async () => {
    mockGetHistory.mockResolvedValue(transfers);
    await renderWithClient(<TransferHistoryScreen />);
    await screen.findByText('3 movimientos');

    await fireEvent.changeText(screen.getByLabelText('Buscar por destinatario'), 'Carlos');

    expect(mockSetParams).toHaveBeenCalledWith({ q: 'Carlos', min: '', max: '', from: '', to: '' });
  });

  it('applies the filters from the URL and shows removable chips', async () => {
    mockParams = { q: 'Mariana', min: '100000', max: '1000000' };
    mockGetHistory.mockResolvedValue(transfers);
    await renderWithClient(<TransferHistoryScreen />);

    expect(await screen.findByText('2 resultados con los filtros aplicados')).toBeTruthy();
    expect(screen.queryByText('Carlos Ramírez')).toBeNull();
    expect(screen.getByLabelText('Filtros, 2 activos')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Quitar filtro Mariana'));

    expect(mockSetParams).toHaveBeenCalledWith({
      q: '',
      min: '100000',
      max: '1000000',
      from: '',
      to: '',
    });
  });

  it('opens the filters sheet with the current params', async () => {
    mockParams = { q: 'Mariana' };
    mockGetHistory.mockResolvedValue(transfers);
    await renderWithClient(<TransferHistoryScreen />);
    await screen.findByText('2 resultados con los filtros aplicados');

    await fireEvent.press(screen.getByLabelText('Filtros, 1 activos'));

    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/history/filters',
      params: { q: 'Mariana', min: '', max: '', from: '', to: '' },
    });
  });

  it('suggests clearing filters when nothing matches', async () => {
    mockParams = { q: 'Nadie' };
    mockGetHistory.mockResolvedValue(transfers);
    await renderWithClient(<TransferHistoryScreen />);

    expect(await screen.findByText('No encontramos transferencias')).toBeTruthy();
    await fireEvent.press(screen.getByText('Limpiar filtros'));
    expect(mockSetParams).toHaveBeenCalledWith({ q: '', min: '', max: '', from: '', to: '' });
  });

  it('shows the empty state and leads to transfer', async () => {
    mockGetHistory.mockResolvedValue([]);
    await renderWithClient(<TransferHistoryScreen />);

    expect(await screen.findByText('Aún no tienes transferencias')).toBeTruthy();
    expect(screen.getByText('Sin movimientos')).toBeTruthy();
    await fireEvent.press(screen.getByText('Hacer una transferencia'));
    expect(mockNavigate).toHaveBeenCalledWith('/transfer');
  });

  it('shows a connection error and retries', async () => {
    mockGetHistory.mockRejectedValueOnce(new AppError('NETWORK', 'Sin conexión'));
    await renderWithClient(<TransferHistoryScreen />);

    expect(await screen.findByText('No pudimos cargar tu historial')).toBeTruthy();
    expect(screen.getByText('Sin conexión')).toBeTruthy();

    mockGetHistory.mockResolvedValue(transfers);
    await fireEvent.press(screen.getByText('Reintentar'));
    expect(await screen.findByText('3 movimientos')).toBeTruthy();
  });
});
