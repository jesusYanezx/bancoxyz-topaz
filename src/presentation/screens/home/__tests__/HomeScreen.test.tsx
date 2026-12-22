import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { AppError } from '@/domain/errors/AppError';
import HomeScreen from '@/presentation/screens/home';
import { useAuthStore } from '@/presentation/store/auth-store';

const mockGetBalance = jest.fn();
const mockGetHistory = jest.fn();
const mockGetHidden = jest.fn();
const mockSetHidden = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@/di/container', () => ({
  container: {
    getAccountBalance: { execute: () => mockGetBalance() },
    getTransferHistory: { execute: () => mockGetHistory() },
    preferencesRepository: {
      getBalanceHidden: () => mockGetHidden(),
      setBalanceHidden: (hidden: boolean) => mockSetHidden(hidden),
    },
    logout: { execute: jest.fn() },
  },
}));

jest.mock('expo-router', () => ({
  useRouter: () => ({ navigate: mockNavigate }),
}));

const renderWithClient = (ui: ReactElement) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
};

const transfers = [
  {
    value: 250000,
    date: '2026-12-20',
    currency: 'COP',
    payee: { document: '1', name: 'Carlos Ramírez' },
  },
  {
    value: 89900,
    date: '2026-12-10',
    currency: 'COP',
    payee: { document: '2', name: 'Servicios S.A.' },
  },
  {
    value: 430000,
    date: '2026-11-28',
    currency: 'COP',
    payee: { document: '3', name: 'Andrés Torres' },
  },
  {
    value: 75000,
    date: '2026-11-15',
    currency: 'COP',
    payee: { document: '4', name: 'Valentina Ríos' },
  },
];

describe('HomeScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGetHidden.mockResolvedValue(false);
    mockSetHidden.mockResolvedValue(undefined);
    useAuthStore.setState({
      user: { id: 1, name: 'Laura Gómez', email: 'laura@correo.com' },
      status: 'authenticated',
      sessionExpired: false,
    });
  });

  it('shows the greeting, balance and the three latest transfers', async () => {
    mockGetBalance.mockResolvedValue({ amount: 4850000, currency: 'COP' });
    mockGetHistory.mockResolvedValue(transfers);

    await renderWithClient(<HomeScreen />);

    expect(screen.getByText('Hola, Laura')).toBeTruthy();
    expect(await screen.findByText(/4\.850\.000,00/)).toBeTruthy();
    expect(await screen.findByText('Carlos Ramírez')).toBeTruthy();
    expect(screen.getByText('Andrés Torres')).toBeTruthy();
    expect(screen.queryByText('Valentina Ríos')).toBeNull();
  });

  it('hides the balance and remembers the preference', async () => {
    mockGetBalance.mockResolvedValue({ amount: 4850000, currency: 'COP' });
    mockGetHistory.mockResolvedValue([]);

    await renderWithClient(<HomeScreen />);
    await fireEvent.press(await screen.findByLabelText('Ocultar saldo'));

    expect(await screen.findByText('$ ••••••••')).toBeTruthy();
    expect(screen.queryByText(/4\.850\.000,00/)).toBeNull();
    expect(mockSetHidden).toHaveBeenCalledWith(true);
  });

  it('shows the empty state and navigates to transfer', async () => {
    mockGetBalance.mockResolvedValue({ amount: 0, currency: 'COP' });
    mockGetHistory.mockResolvedValue([]);

    await renderWithClient(<HomeScreen />);
    await fireEvent.press(await screen.findByText('Hacer una transferencia'));

    expect(screen.getByText('Aún no tienes transferencias')).toBeTruthy();
    expect(screen.queryByText('Ver todo')).toBeNull();
    expect(mockNavigate).toHaveBeenCalledWith('/transfer');
  });

  it('shows errors and retries', async () => {
    mockGetBalance.mockRejectedValue(new AppError('NETWORK', 'sin red'));
    mockGetHistory.mockRejectedValue(new AppError('NETWORK', 'sin red'));

    await renderWithClient(<HomeScreen />);

    expect(await screen.findByText('No pudimos cargar tu saldo.')).toBeTruthy();
    expect(await screen.findByText('No pudimos cargar tus transferencias')).toBeTruthy();

    mockGetBalance.mockResolvedValue({ amount: 100, currency: 'COP' });
    await fireEvent.press(screen.getAllByText('Reintentar')[0]);

    expect(await screen.findByText(/100,00/)).toBeTruthy();
  });
});
