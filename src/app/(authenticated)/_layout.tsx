import { Stack } from 'expo-router';
import { Platform } from 'react-native';

import { colors, radius } from '@/core/constants/theme';

const sheetOptions = Platform.select({
  ios: {
    presentation: 'formSheet',
    sheetAllowedDetents: 'fitToContents',
    sheetGrabberVisible: true,
    sheetCornerRadius: radius.xl,
    contentStyle: { backgroundColor: colors.surface },
  },
  default: {
    presentation: 'modal',
    contentStyle: { backgroundColor: colors.surface },
  },
} as const);

export default function AuthenticatedLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="transfer/confirm" options={sheetOptions} />
      <Stack.Screen name="history/filters" options={sheetOptions} />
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
