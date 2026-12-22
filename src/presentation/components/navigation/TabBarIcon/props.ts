import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

type IoniconsProps = ComponentProps<typeof Ionicons>;

export type TabBarIconName = IoniconsProps['name'];

export interface TabBarIconProps {
  name: TabBarIconName;
  color: string;
}
