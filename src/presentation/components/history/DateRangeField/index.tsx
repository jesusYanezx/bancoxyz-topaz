import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Keyboard, Pressable, Text, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';
import { t } from '@/core/i18n';
import { formatDate, parseIsoDate } from '@/core/utils/date';
import { Calendar } from '@/presentation/components/ui/Calendar';

import type { DateRangeBoundary, DateRangeFieldProps } from './props';
import { styles } from './style';

const CAPTION_KEYS = {
  from: 'filters.from',
  to: 'filters.to',
} as const;

export function DateRangeField({ from, to, onChange, error }: DateRangeFieldProps) {
  const [active, setActive] = useState<DateRangeBoundary | null>(null);
  const values: Record<DateRangeBoundary, string | null> = { from, to };

  const open = (boundary: DateRangeBoundary) => {
    Keyboard.dismiss();
    setActive((current) => (current === boundary ? null : boundary));
  };

  const renderField = (boundary: DateRangeBoundary) => {
    const value = values[boundary];
    const display = value ? formatDate(value) : t('filters.select');
    const invalid = boundary === 'to' && Boolean(error);
    return (
      <Pressable
        key={boundary}
        accessibilityRole="button"
        accessibilityLabel={`${t(CAPTION_KEYS[boundary])}: ${display}`}
        accessibilityState={{ expanded: active === boundary }}
        onPress={() => open(boundary)}
        style={({ pressed }) => [
          styles.field,
          active === boundary && styles.fieldActive,
          invalid && styles.fieldError,
          pressed && styles.fieldPressed,
        ]}>
        <View style={styles.texts}>
          <Text style={styles.caption}>{t(CAPTION_KEYS[boundary])}</Text>
          <Text style={[styles.value, !value && styles.placeholder]}>{display}</Text>
        </View>
        <Ionicons name="calendar-outline" size={sizes.iconMd} color={colors.icon} />
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {renderField('from')}
        {renderField('to')}
      </View>
      {active ? (
        <Calendar
          key={active}
          value={values[active]}
          minimumDate={active === 'to' && from ? parseIsoDate(from) : undefined}
          maximumDate={active === 'from' && to ? parseIsoDate(to) : undefined}
          onSelect={(date) => {
            onChange(active, date);
            setActive(null);
          }}
        />
      ) : null}
      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle-outline" size={sizes.iconSm - 2} color={colors.error} />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}
