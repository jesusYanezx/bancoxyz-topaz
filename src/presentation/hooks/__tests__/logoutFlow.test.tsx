import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';
import type { PropsWithChildren } from 'react';
import { Pressable, Text } from 'react-native';

import { useLogout } from '@/presentation/hooks/useSession';
import { useAuthStore } from '@/presentation/store/auth-store';

const mockLogoutExecute = jest.fn();

jest.mock('@/di/container', () => ({
  container: { logout: { execute: () => mockLogoutExecute() } },
}));

const queryClient = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });

const user = { id: 1, name: 'Laura Gómez', email: 'laura@correo.com' };

function Providers({ children }: PropsWithChildren) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

function RootLayout() {
  const isAuthenticated = useAuthStore((state) => state.status === 'authenticated');
  return (
    <Providers>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="(authenticated)" />
        </Stack.Protected>
        <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name="login" />
        </Stack.Protected>
      </Stack>
    </Providers>
  );
}

function HomeStub() {
  const logout = useLogout();
  return (
    <Pressable accessibilityRole="button" onPress={() => void logout()}>
      <Text>Cerrar sesión</Text>
    </Pressable>
  );
}

function LoginStub() {
  const setSession = useAuthStore((state) => state.setSession);
  return (
    <Pressable accessibilityRole="button" onPress={() => setSession({ token: 'nuevo', user })}>
      <Text>Iniciar sesión</Text>
    </Pressable>
  );
}

const routes = {
  _layout: RootLayout,
  login: LoginStub,
  '(authenticated)/_layout': () => <Stack screenOptions={{ headerShown: false }} />,
  '(authenticated)/index': HomeStub,
};

const authenticate = () =>
  useAuthStore.setState({ user, status: 'authenticated', sessionExpired: false });

describe('logout flow', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    queryClient.clear();
    queryClient.setQueryData(['balance'], { amount: 100, currency: 'COP' });
    authenticate();
  });

  it('opens home on launch when there is a session', async () => {
    await renderRouter(routes, { initialUrl: '/' });
    expect(screen.getByText('Cerrar sesión')).toBeTruthy();
  });

  it('opens login on launch when there is no session', async () => {
    useAuthStore.setState({ user: null, status: 'unauthenticated', sessionExpired: false });
    await renderRouter(routes, { initialUrl: '/' });
    expect(screen).toHavePathname('/login');
  });

  it('clears the session and the cache and lands on login', async () => {
    mockLogoutExecute.mockResolvedValue(undefined);
    await renderRouter(routes, { initialUrl: '/' });

    await fireEvent.press(screen.getByText('Cerrar sesión'));

    expect(await screen.findByText('Iniciar sesión')).toBeTruthy();
    expect(screen).toHavePathname('/login');
    expect(mockLogoutExecute).toHaveBeenCalledTimes(1);
    expect(useAuthStore.getState()).toMatchObject({
      user: null,
      status: 'unauthenticated',
      sessionExpired: false,
    });
    expect(queryClient.getQueryData(['balance'])).toBeUndefined();
    expect(screen.queryByText('Cerrar sesión')).toBeNull();
  });

  it('still signs out when clearing secure storage fails', async () => {
    mockLogoutExecute.mockRejectedValue(new Error('keychain'));
    await renderRouter(routes, { initialUrl: '/' });

    await fireEvent.press(screen.getByText('Cerrar sesión'));

    expect(await screen.findByText('Iniciar sesión')).toBeTruthy();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
  });

  it('allows a new login after logging out', async () => {
    mockLogoutExecute.mockResolvedValue(undefined);
    await renderRouter(routes, { initialUrl: '/' });

    await fireEvent.press(screen.getByText('Cerrar sesión'));
    await fireEvent.press(await screen.findByText('Iniciar sesión'));

    expect(await screen.findByText('Cerrar sesión')).toBeTruthy();
    expect(screen).toHavePathname('/');
    expect(useAuthStore.getState().status).toBe('authenticated');
  });
});
