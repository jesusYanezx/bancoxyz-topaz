import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Text, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';

import type { BannerProps, BannerVariant } from './props';
import { styles } from './style';

type IconName = ComponentProps<typeof Ionicons>['name'];

const VARIANTS: Record<BannerVariant, { icon: IconName; iconColor: string }> = {
  error: { icon: 'alert-circle-outline', iconColor: colors.error },
  warning: { icon: 'lock-closed-outline', iconColor: colors.scheduled },
  info: { icon: 'information-circle-outline', iconColor: colors.primary },
  scheduled: { icon: 'time-outline', iconColor: colors.scheduledIcon },
};

export function Banner({ variant, title, message }: BannerProps) {
  const { icon, iconColor } = VARIANTS[variant];
  const textStyle = styles[`${variant}Text`];

  return (
    <View
      accessibilityRole={variant === 'error' ? 'alert' : 'summary'}
      accessibilityLiveRegion="polite"
      style={[styles.container, styles[variant]]}>
      <Ionicons name={icon} size={sizes.iconMd} color={iconColor} style={styles.icon} />
      <View style={styles.content}>
        <Text style={[styles.title, textStyle]}>{title}</Text>
        {message ? <Text style={[styles.message, textStyle]}>{message}</Text> : null}
      </View>
    </View>
  );
}
