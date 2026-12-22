import { StyleSheet } from 'react-native';

import { colors, layout, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: layout.screenPadding,
    gap: spacing[2],
  },
  title: {
    ...typography.titleLg,
    color: colors.text,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
