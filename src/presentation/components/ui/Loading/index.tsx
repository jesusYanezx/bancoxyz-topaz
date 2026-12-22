import { ActivityIndicator, Text, View } from 'react-native';

import { colors } from '@/core/constants/theme';

import type { LoadingProps } from './props';
import { styles } from './style';

export function Loading({ message, fullScreen = false }: LoadingProps) {
  return (
    <View style={[styles.container, fullScreen && styles.fullScreen]}>
      <ActivityIndicator size="large" color={colors.primary} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}
