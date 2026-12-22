import { StyleSheet } from 'react-native';

import { colors, elevation, layout, radius, spacing, typography } from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: layout.screenPadding,
    paddingBottom: spacing[8],
  },
  header: {
    paddingTop: spacing[6],
    paddingBottom: spacing[2],
    gap: spacing[4],
  },
  titles: {
    gap: spacing[1],
  },
  title: {
    ...typography.titleLg,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  search: {
    flex: 1,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
  },
  sectionHeader: {
    ...typography.overline,
    color: colors.textSecondary,
    paddingTop: spacing[5],
    paddingBottom: spacing[2],
    backgroundColor: colors.background,
  },
  row: {
    paddingHorizontal: spacing[4],
    backgroundColor: colors.surface,
  },
  rowFirst: {
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
  },
  rowLast: {
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
    ...elevation.sm,
  },
  skeletonCard: {
    marginTop: spacing[5],
    paddingHorizontal: spacing[4],
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: spacing[10],
  },
});
