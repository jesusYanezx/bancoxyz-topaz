import { Pressable, Text } from 'react-native';

import type { ChoiceChipProps } from './props';
import { styles } from './style';

export function ChoiceChip({ label, selected, onPress }: ChoiceChipProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected, checked: selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        pressed && !selected && styles.pressed,
        selected && styles.selected,
      ]}>
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}
