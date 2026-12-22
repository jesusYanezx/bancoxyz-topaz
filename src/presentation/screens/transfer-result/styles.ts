import { StyleSheet } from 'react-native';

import { colors, elevation, layout, radius, sizes, spacing, typography } from '@/core/constants/theme';

const ICON_CIRCLE = 80;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: layout.screenPadding - spacing[2],
    paddingTop: spacing[2],
  },
  close: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  closePressed: {
    backgroundColor: colors.surfaceSunken,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing[6],
    gap: spacing[6],
  },
  hero: {
    alignItems: 'center',
    gap: spacing[3],
  },
  iconCircle: {
    width: ICON_CIRCLE,
    height: ICON_CIRCLE,
    borderRadius: ICON_CIRCLE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[2],
  },
  successCircle: {
    backgroundColor: colors.successBackground,
  },
  scheduledCircle: {
    backgroundColor: colors.scheduledBackground,
  },
  failureCircle: {
    backgroundColor: colors.errorBackground,
  },
  title: {
    ...typography.titleLg,
    color: colors.text,
    textAlign: 'center',
  },
  message: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  receipt: {
    padding: layout.cardPadding,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    gap: spacing[4],
    ...elevation.sm,
  },
  amountBlock: {
    alignItems: 'center',
    gap: spacing[1],
    paddingBottom: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    borderStyle: 'dashed',
  },
  overline: {
    ...typography.overline,
    color: colors.textSecondary,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing[1] + 2,
  },
  amount: {
    ...typography.display,
    fontSize: 30,
    lineHeight: 36,
    color: colors.text,
  },
  amountCurrency: {
    ...typography.label,
    fontSize: 14,
    color: colors.textSecondary,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[2],
    padding: spacing[4],
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  noteText: {
    ...typography.bodySm,
    flex: 1,
    color: colors.textSecondary,
  },
  footer: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing[3],
    paddingBottom: spacing[4],
    gap: spacing[2],
  },
});
