import { StyleSheet } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    gap: layout.labelGap,
  },
  row: {
    flexDirection: 'row',
    gap: spacing[3],
  },
  field: {
    flex: 1,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  fieldActive: {
    borderColor: colors.primary,
    boxShadow: `0px 0px 0px 1px ${colors.primary}, 0px 0px 0px 5px ${colors.focusRing}`,
  },
  fieldError: {
    borderColor: colors.error,
  },
  fieldPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  texts: {
    gap: 2,
  },
  caption: {
    ...typography.bodySm,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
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
