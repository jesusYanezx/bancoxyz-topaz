import { Stack } from 'expo-router';

import { colors, radius } from '@/core/constants/theme';

export default function AuthenticatedLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="transfer/confirm"
        options={{
          presentation: 'formSheet',
          sheetAllowedDetents: 'fitToContents',
          sheetGrabberVisible: true,
          sheetCornerRadius: radius.xl,
          contentStyle: { backgroundColor: colors.surface },
        }}
      />
      <Stack.Screen
        name="transfer/result"
        options={{
          presentation: 'fullScreenModal',
          gestureEnabled: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      />
    </Stack>
  );
}
