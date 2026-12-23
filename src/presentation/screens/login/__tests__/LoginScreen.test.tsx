import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { AppError } from '@/domain/errors/AppError';
import { getCredentialsErrorMessage } from '@/presentation/formatters/validation';
import LoginScreen from '@/presentation/screens/login';
import { useAuthStore } from '@/presentation/store/auth-store';

const mockExecute = jest.fn();

jest.mock('@/di/container', () => ({
  container: { login: { execute: (...args: unknown[]) => mockExecute(...args) } },
}));

const renderWithClient = (ui: ReactElement) => {
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: false, gcTime: Infinity } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
};

const session = {
  token: 'token-123',
  user: { id: 7, name: 'Laura Gómez', email: 'laura@correo.com' },
};

describe('LoginScreen', () => {
  beforeEach(() => {
    mockExecute.mockReset();
    useAuthStore.setState({ user: null, status: 'unauthenticated', sessionExpired: false });
  });

  it('shows required field errors and does not call the API', async () => {
    await renderWithClient(<LoginScreen />);

    await fireEvent.press(screen.getByText('Iniciar sesión'));

    expect(await screen.findByText(getCredentialsErrorMessage('emailRequired')!)).toBeTruthy();
    expect(screen.getByText(getCredentialsErrorMessage('passwordRequired')!)).toBeTruthy();
    expect(mockExecute).not.toHaveBeenCalled();
  });

  it('logs in and stores the session', async () => {
    mockExecute.mockResolvedValue(session);
    await renderWithClient(<LoginScreen />);

    await fireEvent.changeText(screen.getByLabelText('Correo electrónico'), 'laura@correo.com');
    await fireEvent.changeText(screen.getByLabelText('Contraseña'), 'Secreta123');
    await fireEvent.press(screen.getByText('Iniciar sesión'));

    await waitFor(() => expect(useAuthStore.getState().status).toBe('authenticated'));
    expect(mockExecute).toHaveBeenCalledWith({ email: 'laura@correo.com', password: 'Secreta123' });
    expect(useAuthStore.getState().user).toEqual(session.user);
  });

  it('shows the invalid credentials banner', async () => {
    mockExecute.mockRejectedValue(new AppError('INVALID_CREDENTIALS', 'x', 401));
    await renderWithClient(<LoginScreen />);

    await fireEvent.changeText(screen.getByLabelText('Correo electrónico'), 'laura@correo.com');
    await fireEvent.changeText(screen.getByLabelText('Contraseña'), 'incorrecta');
    await fireEvent.press(screen.getByText('Iniciar sesión'));

    expect(await screen.findByText('Correo o contraseña incorrectos')).toBeTruthy();
  });

  it('shows the expired session warning', async () => {
    useAuthStore.setState({ sessionExpired: true });
    await renderWithClient(<LoginScreen />);

    expect(screen.getByText('Tu sesión expiró')).toBeTruthy();
  });
});
