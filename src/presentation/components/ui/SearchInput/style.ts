import { StyleSheet } from 'react-native';

import { colors, radius, sizes, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  field: {
    minHeight: sizes.control,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    paddingLeft: spacing[4],
    paddingRight: spacing[1],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  fieldFocused: {
    borderColor: colors.primary,
    boxShadow: `0px 0px 0px 1px ${colors.primary}, 0px 0px 0px 5px ${colors.focusRing}`,
  },
  input: {
    ...typography.bodyLg,
    flex: 1,
    minHeight: sizes.control - 2,
    color: colors.text,
  },
  clear: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
  },
  clearPressed: {
    backgroundColor: colors.surfaceMuted,
  },
});
