import { colors, palette } from './colors';
import { elevation } from './elevation';
import { radius } from './radius';
import { layout, sizes, spacing } from './spacing';
import { fontFamily, typography } from './typography';

export { colors, palette } from './colors';
export type { ColorToken } from './colors';
export { elevation } from './elevation';
export type { ElevationToken } from './elevation';
export { radius } from './radius';
export type { RadiusToken } from './radius';
export { layout, sizes, spacing } from './spacing';
export type { SpacingToken } from './spacing';
export { fontFamily, typography } from './typography';
export type { TypographyVariant } from './typography';

export const theme = {
  colors,
  palette,
  typography,
  fontFamily,
  spacing,
  layout,
  sizes,
  radius,
  elevation,
} as const;

export type Theme = typeof theme;
