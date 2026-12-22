import { StyleSheet } from 'react-native';

import { colors, radius, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[3],
    paddingVertical: spacing[3] + 2,
    paddingHorizontal: spacing[4],
    borderRadius: radius.md,
  },
  icon: {
    marginTop: 1,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...typography.label,
    fontSize: 14,
    lineHeight: 20,
  },
  message: {
    ...typography.bodySm,
  },
  error: {
    backgroundColor: colors.errorBackground,
  },
  errorText: {
    color: colors.errorText,
  },
  warning: {
    backgroundColor: colors.scheduledBackground,
  },
  warningText: {
    color: colors.scheduledText,
  },
  scheduled: {
    backgroundColor: colors.scheduledBackground,
  },
  scheduledText: {
    color: colors.scheduledText,
  },
  info: {
    backgroundColor: colors.primarySubtle,
  },
  infoText: {
    color: colors.primaryPressed,
  },
});
