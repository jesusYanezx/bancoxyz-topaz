import { StyleSheet } from 'react-native';

import { colors, fontFamily, radius, sizes, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    minHeight: sizes.listRow,
    paddingVertical: spacing[3],
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  iconCircle: {
    width: sizes.iconCircle,
    height: sizes.iconCircle,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedIcon: {
    backgroundColor: colors.primarySubtle,
  },
  scheduledIcon: {
    backgroundColor: colors.scheduledBackground,
  },
  texts: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  name: {
    fontFamily: fontFamily.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.text,
  },
  meta: {
    ...typography.bodySm,
    color: colors.textSecondary,
  },
  scheduledMeta: {
    color: colors.scheduled,
  },
  amounts: {
    alignItems: 'flex-end',
  },
  amount: {
    fontFamily: fontFamily.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  currency: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
});
