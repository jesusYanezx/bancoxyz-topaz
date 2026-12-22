import type { StyleProp, ViewStyle } from 'react-native';

import type { StatusBadgeTone } from '@/presentation/components/ui/StatusBadge/props';

export interface TransferDetailRow {
  label: string;
  value?: string;
  suffix?: string;
  badge?: { label: string; tone: StatusBadgeTone; withIcon?: boolean };
}

export type TransferDetailsVariant = 'card' | 'muted' | 'plain';

export interface TransferDetailsProps {
  rows: readonly TransferDetailRow[];
  title?: string;
  variant?: TransferDetailsVariant;
  dividers?: boolean;
  style?: StyleProp<ViewStyle>;
}
