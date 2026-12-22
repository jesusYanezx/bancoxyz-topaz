import type { DimensionValue, StyleProp, ViewStyle } from 'react-native';

export type SkeletonTone = 'default' | 'inverse';

export interface SkeletonProps {
  width?: DimensionValue;
  height: number;
  rounded?: boolean;
  tone?: SkeletonTone;
  style?: StyleProp<ViewStyle>;
}
