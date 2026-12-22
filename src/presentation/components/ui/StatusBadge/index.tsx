import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

import { colors } from '@/core/constants/theme';

import type { StatusBadgeProps, StatusBadgeTone } from './props';
import { styles } from './style';

const ICON_COLORS: Record<StatusBadgeTone, string> = {
  success: colors.success,
  scheduled: colors.scheduled,
  neutral: colors.primary,
};

const ICONS = {
  success: 'checkmark-circle-outline',
  scheduled: 'time-outline',
  neutral: 'information-circle-outline',
} as const;

export function StatusBadge({ label, tone, withIcon = false }: StatusBadgeProps) {
  return (
    <View style={[styles.badge, styles[tone]]}>
      {withIcon ? <Ionicons name={ICONS[tone]} size={12} color={ICON_COLORS[tone]} /> : null}
      <Text style={[styles.label, styles[`${tone}Label`]]}>{label}</Text>
    </View>
  );
}
