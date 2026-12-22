import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { Loading } from '@/presentation/components/ui/Loading';
import { useSessionBootstrap } from '@/presentation/hooks/useSession';
import { QueryProvider } from '@/presentation/providers/query-provider';

void SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { isReady, isAuthenticated } = useSessionBootstrap();

  useEffect(() => {
    if (isReady) {
      void SplashScreen.hideAsync();
    }
  }, [isReady]);

  if (!isReady) {
    return <Loading fullScreen />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="login" />
      </Stack.Protected>
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(authenticated)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <QueryProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </QueryProvider>
  );
}
