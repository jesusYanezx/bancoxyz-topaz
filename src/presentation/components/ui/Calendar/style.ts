import { StyleSheet } from 'react-native';

import { colors, fontFamily, radius, sizes, spacing, typography } from '@/core/constants/theme';

const DAY_SIZE = sizes.touchTarget;

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing[3],
    paddingTop: spacing[2],
    paddingBottom: spacing[3],
    gap: spacing[1],
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: spacing[2],
  },
  title: {
    ...typography.titleSm,
    color: colors.text,
  },
  navigation: {
    flexDirection: 'row',
    gap: spacing[1],
  },
  navButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  navButtonPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekday: {
    ...typography.overline,
    color: colors.textSecondary,
    paddingVertical: spacing[1],
  },
  day: {
    width: DAY_SIZE,
    height: DAY_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  dayToday: {
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  daySelected: {
    backgroundColor: colors.primary,
  },
  dayPressed: {
    backgroundColor: colors.primarySubtle,
  },
  dayLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 16,
    lineHeight: 20,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  dayLabelToday: {
    fontFamily: fontFamily.semibold,
    color: colors.primary,
  },
  dayLabelSelected: {
    fontFamily: fontFamily.semibold,
    color: colors.textInverse,
  },
  dayLabelDisabled: {
    color: colors.textTertiary,
  },
});
