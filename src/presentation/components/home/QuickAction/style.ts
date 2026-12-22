import { StyleSheet } from 'react-native';

import {
  colors,
  elevation,
  fontFamily,
  radius,
  sizes,
  spacing,
  typography,
} from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing[4],
    gap: spacing[3],
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...elevation.sm,
  },
  pressed: {
    backgroundColor: colors.surfaceMuted,
    transform: [{ scale: 0.98 }],
  },
  iconCircle: {
    width: sizes.iconCircle,
    height: sizes.iconCircle,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: colors.primary,
  },
  subtle: {
    backgroundColor: colors.primarySubtle,
  },
  texts: {
    gap: 2,
  },
  title: {
    fontFamily: fontFamily.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.text,
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.textSecondary,
  },
});
