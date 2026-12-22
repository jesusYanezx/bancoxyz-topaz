import { StyleSheet } from 'react-native';

import { colors, layout, radius, sizes, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing[6],
    gap: spacing[5],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    ...typography.titleSm,
    fontSize: 20,
    lineHeight: 26,
    color: colors.text,
  },
  close: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    marginRight: -spacing[2],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  closePressed: {
    backgroundColor: colors.surfaceMuted,
  },
  group: {
    gap: layout.labelGap,
  },
  label: {
    ...typography.label,
    color: colors.text,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[3],
  },
  half: {
    flex: 1,
  },
  presets: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
  },
  actions: {
    flexDirection: 'row',
    gap: spacing[3],
  },
  clear: {
    flex: 1,
  },
  apply: {
    flex: 2,
  },
});
