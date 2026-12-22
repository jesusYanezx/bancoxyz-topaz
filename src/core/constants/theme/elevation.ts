import type { ViewStyle } from 'react-native';

export const elevation = {
  none: {},
  sm: {
    boxShadow: '0px 1px 3px rgba(14, 26, 31, 0.08)',
  },
  md: {
    boxShadow: '0px 8px 24px rgba(14, 26, 31, 0.12)',
  },
  sheet: {
    boxShadow: '0px -8px 24px rgba(14, 26, 31, 0.12)',
  },
} as const satisfies Record<string, Pick<ViewStyle, 'boxShadow'>>;

export type ElevationToken = keyof typeof elevation;
