import { StyleSheet } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing[8],
    gap: spacing[5],
  },
  title: {
    ...typography.titleSm,
    fontSize: 20,
    lineHeight: 26,
    color: colors.text,
    textAlign: 'center',
  },
  amountBlock: {
    alignItems: 'center',
    gap: spacing[1],
  },
  overline: {
    ...typography.overline,
    color: colors.textSecondary,
  },
  amount: {
    ...typography.display,
    color: colors.text,
  },
  currencyChip: {
    marginTop: spacing[1],
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[3],
    borderRadius: radius.xs,
    backgroundColor: colors.primarySubtle,
  },
  currencyChipLabel: {
    ...typography.label,
    color: colors.primary,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[2],
  },
  noteText: {
    ...typography.bodySm,
    flex: 1,
    color: colors.textSecondary,
  },
  actions: {
    gap: spacing[3],
  },
});
