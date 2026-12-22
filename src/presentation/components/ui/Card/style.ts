import { StyleSheet } from 'react-native';

import { colors, elevation, layout, radius } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: layout.cardPadding,
    ...elevation.sm,
  },
});
