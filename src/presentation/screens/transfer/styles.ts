import { StyleSheet } from 'react-native';

import { colors, layout, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: layout.screenPadding,
    paddingTop: spacing[6],
    gap: layout.fieldGap,
  },
  title: {
    ...typography.titleLg,
    color: colors.text,
    marginBottom: spacing[1],
  },
  amountGroup: {
    gap: layout.labelGap,
  },
  label: {
    ...typography.label,
    color: colors.text,
  },
  footer: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing[3],
    paddingBottom: spacing[4],
    backgroundColor: colors.background,
  },
});
