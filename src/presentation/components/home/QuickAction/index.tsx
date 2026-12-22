import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';

import type { QuickActionProps } from './props';
import { styles } from './style';

export function QuickAction({
  title,
  subtitle,
  icon,
  iconRotation = 0,
  tone = 'primary',
  onPress,
}: QuickActionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${subtitle}`}
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      <View style={[styles.iconCircle, styles[tone]]}>
        <Ionicons
          name={icon}
          size={sizes.iconMd}
          color={tone === 'primary' ? colors.textInverse : colors.primary}
          style={iconRotation ? { transform: [{ rotate: `${iconRotation}deg` }] } : undefined}
        />
      </View>
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}
