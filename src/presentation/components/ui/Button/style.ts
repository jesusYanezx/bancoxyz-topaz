import { StyleSheet } from 'react-native';

import { colors, radius, sizes, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  base: {
    minHeight: sizes.control,
    paddingHorizontal: spacing[5],
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing[2],
  },
  primary: {
    backgroundColor: colors.primary,
  },
  primaryPressed: {
    backgroundColor: colors.primaryPressed,
  },
  primaryDisabled: {
    backgroundColor: colors.disabledBackground,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
  },
  secondaryPressed: {
    backgroundColor: colors.primarySubtle,
    borderColor: colors.primary,
  },
  secondaryDisabled: {
    borderColor: colors.border,
  },
  text: {
    minHeight: sizes.touchTarget,
    backgroundColor: 'transparent',
  },
  textPressed: {
    backgroundColor: colors.primarySubtle,
  },
  textDisabled: {},
  pressedScale: {
    transform: [{ scale: 0.98 }],
  },
  label: {
    ...typography.button,
    color: colors.primary,
  },
  labelPrimary: {
    color: colors.textInverse,
  },
  labelDisabled: {
    color: colors.textDisabled,
  },
});
