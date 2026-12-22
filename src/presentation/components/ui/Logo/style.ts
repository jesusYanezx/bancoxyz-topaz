import { StyleSheet } from 'react-native';

import { colors, fontFamily, spacing } from '@/core/constants/theme';

export const MARK_SIZE = { sm: 34, md: 44 } as const;

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  mark: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bar: {
    position: 'absolute',
    borderRadius: 2,
  },
  barPrimary: {
    backgroundColor: colors.textInverse,
    transform: [{ rotate: '45deg' }],
  },
  barAccent: {
    backgroundColor: colors.primaryAccent,
    transform: [{ rotate: '-45deg' }],
  },
  wordmark: {
    fontFamily: fontFamily.displayMedium,
    color: colors.text,
    letterSpacing: -0.4,
  },
  wordmarkStrong: {
    fontFamily: fontFamily.displayBold,
  },
});
