import { StyleSheet } from 'react-native';

import { colors, radius } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  base: {
    borderRadius: radius.xs,
  },
  rounded: {
    borderRadius: radius.full,
  },
  default: {
    backgroundColor: colors.surfaceSunken,
  },
  inverse: {
    backgroundColor: colors.onPrimaryOverlay,
  },
});
