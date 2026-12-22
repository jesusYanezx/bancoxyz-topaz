import { StyleSheet } from 'react-native';

import { colors, elevation, radius, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    borderRadius: radius.lg,
    paddingHorizontal: spacing[5],
    paddingVertical: spacing[4],
    gap: spacing[1],
  },
  card: {
    backgroundColor: colors.surface,
    ...elevation.sm,
  },
  muted: {
    backgroundColor: colors.background,
    paddingVertical: spacing[1],
  },
  plain: {
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  title: {
    ...typography.overline,
    color: colors.textSecondary,
    marginBottom: spacing[1],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[3],
    paddingVertical: spacing[1],
  },
  rowSpacious: {
    paddingVertical: spacing[3] + 2,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  label: {
    ...typography.body,
    color: colors.textSecondary,
  },
  valueGroup: {
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    gap: spacing[2],
  },
  value: {
    ...typography.label,
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
    textAlign: 'right',
  },
  suffix: {
    ...typography.label,
    fontSize: 15,
    lineHeight: 22,
    color: colors.scheduled,
  },
});
