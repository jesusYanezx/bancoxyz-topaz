import { StyleSheet } from 'react-native';

import { colors, radius, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1],
    paddingVertical: 2,
    paddingHorizontal: spacing[2],
    borderRadius: radius.xs,
  },
  label: {
    ...typography.label,
    fontSize: 12,
  },
  success: {
    backgroundColor: colors.successBackground,
  },
  successLabel: {
    color: colors.success,
  },
  scheduled: {
    backgroundColor: colors.scheduledBackground,
  },
  scheduledLabel: {
    color: colors.scheduled,
  },
  neutral: {
    backgroundColor: colors.primarySubtle,
  },
  neutralLabel: {
    color: colors.primary,
  },
});
