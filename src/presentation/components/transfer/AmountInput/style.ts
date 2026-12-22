import { StyleSheet } from 'react-native';

import { colors, layout, radius, sizes, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    gap: layout.labelGap,
  },
  field: {
    minHeight: sizes.controlAmount + 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    paddingHorizontal: spacing[4],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  fieldFocused: {
    borderColor: colors.primary,
    boxShadow: `0px 0px 0px 1px ${colors.primary}, 0px 0px 0px 5px ${colors.focusRing}`,
  },
  fieldError: {
    borderColor: colors.error,
    boxShadow: `0px 0px 0px 0.5px ${colors.error}`,
  },
  symbol: {
    ...typography.amount,
    fontSize: 28,
    lineHeight: 34,
    color: colors.textSecondary,
  },
  input: {
    ...typography.amount,
    fontSize: 28,
    lineHeight: 34,
    flex: 1,
    paddingVertical: spacing[3],
    color: colors.text,
  },
  currency: {
    ...typography.label,
    fontSize: 14,
    color: colors.textSecondary,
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
  hint: {
    ...typography.bodySm,
    color: colors.textSecondary,
  },
});
