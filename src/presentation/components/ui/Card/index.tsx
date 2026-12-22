import { View } from 'react-native';

import type { CardProps } from './props';
import { styles } from './style';

export function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}
