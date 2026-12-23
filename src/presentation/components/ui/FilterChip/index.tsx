import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';
import { t } from '@/core/i18n';

import type { FilterChipProps } from './props';
import { styles } from './style';

export function FilterChip({ label, onRemove }: FilterChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('history.removeFilter', { label })}
      onPress={onRemove}
      hitSlop={4}
      style={({ pressed }) => [styles.chip, pressed && styles.pressed]}>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
      <Ionicons name="close" size={sizes.iconSm} color={colors.primaryPressed} />
    </Pressable>
  );
}
