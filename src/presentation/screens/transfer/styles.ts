import { StyleSheet } from 'react-native';

import { colors, layout, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: layout.screenPadding,
    gap: layout.fieldGap,
  },
  title: {
    ...typography.titleLg,
    color: colors.text,
  },
  text: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
