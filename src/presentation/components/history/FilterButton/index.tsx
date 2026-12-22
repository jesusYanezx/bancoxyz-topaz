import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';

import type { FilterButtonProps } from './props';
import { styles } from './style';

export function FilterButton({ count, onPress }: FilterButtonProps) {
  const active = count > 0;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={active ? `Filtros, ${count} activos` : 'Filtros'}
      onPress={onPress}
      style={({ pressed }) => [styles.button, active && styles.active, pressed && styles.pressed]}>
      <Ionicons
        name="options-outline"
        size={sizes.iconLg}
        color={active ? colors.textInverse : colors.primary}
      />
      {active ? (
        <View style={styles.badge}>
          <Text style={styles.badgeLabel}>{count}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}
