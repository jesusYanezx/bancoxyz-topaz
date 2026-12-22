import { StyleSheet } from 'react-native';

import { colors, radius, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  chip: {
    minHeight: 40,
    paddingHorizontal: spacing[4],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  selected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  pressed: {
    backgroundColor: colors.primarySubtle,
  },
  label: {
    ...typography.label,
    fontSize: 14,
    lineHeight: 18,
    color: colors.text,
  },
  labelSelected: {
    color: colors.textInverse,
  },
});
