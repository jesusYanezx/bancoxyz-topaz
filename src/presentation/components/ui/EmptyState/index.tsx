import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';
import { Button } from '@/presentation/components/ui/Button';

import type { EmptyStateProps } from './props';
import { styles } from './style';

export function EmptyState({
  icon,
  title,
  message,
  tone = 'neutral',
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View style={styles.container} accessibilityRole={tone === 'error' ? 'alert' : undefined}>
      <View style={[styles.iconCircle, styles[tone]]}>
        <Ionicons
          name={icon}
          size={sizes.iconLg}
          color={tone === 'error' ? colors.error : colors.primary}
        />
      </View>
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <Button title={actionLabel} variant="secondary" onPress={onAction} style={styles.action} />
      ) : null}
    </View>
  );
}
