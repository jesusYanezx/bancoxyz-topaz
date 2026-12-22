import { StyleSheet } from 'react-native';

import {
  colors,
  fontFamily,
  layout,
  radius,
  sizes,
  spacing,
  typography,
} from '@/core/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing[3],
    paddingBottom: spacing[8],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: sizes.touchTarget,
  },
  logout: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  greeting: {
    marginTop: spacing[5],
    marginBottom: spacing[5],
    gap: 2,
  },
  date: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  title: {
    ...typography.titleMd,
    fontSize: 26,
    lineHeight: 32,
    color: colors.text,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing[3],
    marginTop: spacing[4],
  },
  sectionHeader: {
    marginTop: spacing[6],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: sizes.touchTarget,
  },
  sectionTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.text,
  },
  sectionLink: {
    ...typography.label,
    fontSize: 14,
    lineHeight: 20,
    color: colors.primary,
  },
  list: {
    paddingVertical: 0,
    paddingHorizontal: spacing[4],
  },
});
