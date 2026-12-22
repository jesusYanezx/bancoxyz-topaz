import Ionicons from '@expo/vector-icons/Ionicons';

import { sizes } from '@/core/constants/theme';

import type { TabBarIconProps } from './props';
import { styles } from './style';

export function TabBarIcon({ name, color }: TabBarIconProps) {
  return <Ionicons name={name} size={sizes.iconLg} color={color} style={styles.icon} />;
}
