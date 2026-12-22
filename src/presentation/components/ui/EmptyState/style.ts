import { StyleSheet } from 'react-native';

import { colors, sizes, spacing, typography } from '@/core/constants/theme';

const ICON_CIRCLE = sizes.iconCircle + spacing[4];

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing[6],
    paddingHorizontal: spacing[4],
    gap: spacing[2],
  },
  iconCircle: {
    width: ICON_CIRCLE,
    height: ICON_CIRCLE,
    borderRadius: ICON_CIRCLE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[2],
  },
  neutral: {
    backgroundColor: colors.primarySubtle,
  },
  error: {
    backgroundColor: colors.errorBackground,
  },
  title: {
    ...typography.titleSm,
    color: colors.text,
    textAlign: 'center',
  },
  message: {
    ...typography.bodySm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  action: {
    marginTop: spacing[2],
    alignSelf: 'stretch',
  },
});
