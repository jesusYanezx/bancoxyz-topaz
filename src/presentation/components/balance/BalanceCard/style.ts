import { StyleSheet } from 'react-native';

import {
  colors,
  elevation,
  fontFamily,
  layout,
  radius,
  sizes,
  spacing,
  typography,
} from '@/core/constants/theme';

export const styles = StyleSheet.create({
  card: {
    padding: layout.cardPadding,
    borderRadius: radius.xl,
    backgroundColor: colors.primary,
    ...elevation.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overline: {
    ...typography.overline,
    color: colors.textOnPrimaryMuted,
  },
  toggle: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    marginVertical: -spacing[3],
    marginRight: -spacing[3],
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  togglePressed: {
    backgroundColor: colors.onPrimaryOverlay,
  },
  amountRow: {
    marginTop: spacing[3],
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    columnGap: spacing[2],
  },
  amount: {
    ...typography.display,
    color: colors.textInverse,
  },
  currency: {
    fontFamily: fontFamily.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.textOnPrimaryMuted,
  },
  skeleton: {
    marginTop: spacing[3],
  },
  errorRow: {
    marginTop: spacing[3],
    gap: spacing[3],
  },
  errorText: {
    ...typography.body,
    color: colors.textInverse,
  },
  retry: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing[4],
    borderRadius: radius.md,
    backgroundColor: colors.onPrimaryOverlay,
  },
  retryPressed: {
    opacity: 0.8,
  },
  retryLabel: {
    ...typography.label,
    color: colors.textInverse,
  },
});
