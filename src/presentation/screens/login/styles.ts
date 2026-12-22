import { StyleSheet } from 'react-native';

import { colors, layout, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing[6],
    paddingTop: spacing[10],
    paddingBottom: spacing[4],
  },
  intro: {
    marginTop: spacing[10],
    gap: spacing[2],
  },
  title: {
    ...typography.titleLg,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  banner: {
    marginTop: spacing[6],
  },
  form: {
    marginTop: spacing[6],
    gap: layout.fieldGap,
  },
  spacer: {
    flex: 1,
    minHeight: spacing[8],
  },
  footer: {
    gap: spacing[4],
  },
  security: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[2],
  },
  securityText: {
    ...typography.bodySm,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
});
