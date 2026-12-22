import { StyleSheet } from 'react-native';

import { colors, layout, radius, sizes, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    gap: layout.labelGap,
  },
  label: {
    ...typography.label,
    color: colors.text,
  },
  input: {
    ...typography.bodyLg,
    minHeight: sizes.control,
    paddingHorizontal: spacing[4],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    color: colors.text,
  },
  inputError: {
    borderWidth: 1.5,
    borderColor: colors.error,
  },
  error: {
    ...typography.bodySm,
    color: colors.error,
  },
});
