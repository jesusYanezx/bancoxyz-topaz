import { StyleSheet } from 'react-native';

import { colors, layout, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: layout.screenPadding,
    gap: layout.fieldGap,
  },
  cardTitle: {
    ...typography.titleSm,
    color: colors.text,
  },
  cardText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  actions: {
    gap: spacing[3],
  },
});
