import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface CardProps extends PropsWithChildren {
  style?: StyleProp<ViewStyle>;
}
