export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
} as const;

export const layout = {
  screenPadding: spacing[5],
  fieldGap: spacing[4],
  sectionGap: spacing[6],
  cardPadding: spacing[5],
  labelGap: spacing[2],
} as const;

export const sizes = {
  control: 52,
  controlCompact: 48,
  controlAmount: 60,
  touchTarget: 44,
  iconCircle: 40,
  iconSm: 16,
  iconMd: 20,
  iconLg: 24,
  tabBar: 50,
  listRow: 64,
} as const;

export type SpacingToken = keyof typeof spacing;
