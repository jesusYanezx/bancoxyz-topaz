import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';

import type { TransferRowProps } from './props';
import { styles } from './style';

const SENT_ICON_ROTATION = { transform: [{ rotate: '45deg' }] };

export function TransferRow({ transfer, showDivider = false }: TransferRowProps) {
  const scheduled = transfer.status === 'scheduled';

  return (
    <View
      accessible
      accessibilityLabel={`${transfer.name}, ${transfer.meta}, ${transfer.amount} ${transfer.currency}`}
      style={[styles.container, showDivider && styles.divider]}>
      <View style={[styles.iconCircle, scheduled ? styles.scheduledIcon : styles.completedIcon]}>
        {scheduled ? (
          <Ionicons name="time-outline" size={sizes.iconMd} color={colors.scheduled} />
        ) : (
          <Ionicons
            name="arrow-up-outline"
            size={sizes.iconMd}
            color={colors.primary}
            style={SENT_ICON_ROTATION}
          />
        )}
      </View>
      <View style={styles.texts}>
        <Text style={styles.name} numberOfLines={1}>
          {transfer.name}
        </Text>
        <Text style={[styles.meta, scheduled && styles.scheduledMeta]} numberOfLines={1}>
          {transfer.meta}
        </Text>
      </View>
      <View style={styles.amounts}>
        <Text style={styles.amount}>{transfer.amount}</Text>
        <Text style={styles.currency}>{transfer.currency}</Text>
      </View>
    </View>
  );
}
