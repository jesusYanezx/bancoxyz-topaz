import { Text, View } from 'react-native';

import { StatusBadge } from '@/presentation/components/ui/StatusBadge';

import type { TransferDetailsProps } from './props';
import { styles } from './style';

export function TransferDetails({
  rows,
  title,
  variant = 'card',
  dividers = false,
  style,
}: TransferDetailsProps) {
  return (
    <View style={[styles.container, styles[variant], style]}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {rows.map((row, index) => (
        <View
          key={row.label}
          accessible
          accessibilityLabel={[row.label, row.value, row.suffix, row.badge?.label]
            .filter(Boolean)
            .join(', ')}
          style={[styles.row, dividers && styles.rowSpacious, dividers && index > 0 && styles.divider]}>
          <Text style={styles.label}>{row.label}</Text>
          <View style={styles.valueGroup}>
            {row.value ? (
              <Text style={styles.value}>
                {row.value}
                {row.suffix ? <Text style={styles.suffix}>{` · ${row.suffix}`}</Text> : null}
              </Text>
            ) : null}
            {row.badge ? (
              <StatusBadge
                label={row.badge.label}
                tone={row.badge.tone}
                withIcon={row.badge.withIcon}
              />
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
}
