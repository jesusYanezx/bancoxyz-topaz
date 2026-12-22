import { StyleSheet } from 'react-native';

import { colors, radius, sizes, typography } from '@/core/constants/theme';

const BADGE_SIZE = 22;

export const styles = StyleSheet.create({
  button: {
    width: sizes.control,
    height: sizes.control,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  active: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  pressed: {
    opacity: 0.85,
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    minWidth: BADGE_SIZE,
    height: BADGE_SIZE,
    paddingHorizontal: 4,
    borderRadius: BADGE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.scheduledAccent,
    borderWidth: 2,
    borderColor: colors.background,
  },
  badgeLabel: {
    ...typography.label,
    fontSize: 11,
    lineHeight: 14,
    color: colors.text,
  },
});
