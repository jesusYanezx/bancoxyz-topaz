import { StyleSheet } from 'react-native';

import { colors, radius, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    minHeight: 36,
    paddingLeft: spacing[3],
    paddingRight: spacing[2],
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
  },
  pressed: {
    backgroundColor: colors.primaryAccent,
  },
  label: {
    ...typography.label,
    fontSize: 14,
    lineHeight: 18,
    color: colors.primaryPressed,
  },
});
