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
  fieldDisabled: {
    backgroundColor: colors.surfaceMuted,
  },
  input: {
    ...typography.bodyLg,
    flex: 1,
    minHeight: sizes.control - 2,
    paddingHorizontal: spacing[4],
    color: colors.text,
  },
  inputWithAccessory: {
    paddingRight: 0,
  },
  inputDisabled: {
    color: colors.textTertiary,
  },
  accessory: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    marginRight: spacing[1],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
  },
  accessoryPressed: {
    backgroundColor: colors.surfaceMuted,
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
