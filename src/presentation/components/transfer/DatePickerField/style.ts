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
  field: {
    minHeight: sizes.control,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  fieldOpen: {
    borderColor: colors.primary,
    boxShadow: `0px 0px 0px 1px ${colors.primary}, 0px 0px 0px 5px ${colors.focusRing}`,
  },
  fieldError: {
    borderColor: colors.error,
    boxShadow: `0px 0px 0px 0.5px ${colors.error}`,
  },
  fieldPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  value: {
    ...typography.bodyLg,
    color: colors.text,
  },
  placeholder: {
    color: colors.textTertiary,
  },
  picker: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1],
  },
  error: {
    ...typography.bodySm,
    flex: 1,
    color: colors.error,
  },
});
