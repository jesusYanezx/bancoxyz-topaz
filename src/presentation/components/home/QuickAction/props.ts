import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

export type QuickActionTone = 'primary' | 'subtle';

export interface QuickActionProps {
  title: string;
  subtitle: string;
  icon: ComponentProps<typeof Ionicons>['name'];
  iconRotation?: number;
  tone?: QuickActionTone;
  onPress: () => void;
}
