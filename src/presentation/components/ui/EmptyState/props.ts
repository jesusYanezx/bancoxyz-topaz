import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

export type EmptyStateTone = 'neutral' | 'error';

export interface EmptyStateProps {
  icon: ComponentProps<typeof Ionicons>['name'];
  title: string;
  message?: string;
  tone?: EmptyStateTone;
  actionLabel?: string;
  onAction?: () => void;
}
