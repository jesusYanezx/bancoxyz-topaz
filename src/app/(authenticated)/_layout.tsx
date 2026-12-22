import { Stack } from 'expo-router';

import { colors, fontFamily } from '@/core/constants/theme';

export default function AuthenticatedLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.textInverse,
        headerTitleStyle: { fontFamily: fontFamily.semibold },
        headerBackButtonDisplayMode: 'minimal',
      }}>
      <Stack.Screen name="home" options={{ title: 'Inicio' }} />
      <Stack.Screen name="transfer" options={{ title: 'Transferir' }} />
      <Stack.Screen name="transfer-history" options={{ title: 'Historial' }} />
    </Stack>
  );
}
