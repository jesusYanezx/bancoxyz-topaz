import { StyleSheet } from 'react-native';

import { colors, sizes, spacing } from '@/core/constants/theme';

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
  texts: {
    flex: 1,
    gap: spacing[2],
  },
  amounts: {
    alignItems: 'flex-end',
    gap: spacing[2],
  },
});
