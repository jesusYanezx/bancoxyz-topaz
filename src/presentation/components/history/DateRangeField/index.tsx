import Ionicons from '@expo/vector-icons/Ionicons';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

import { LOCALE } from '@/core/constants/app';
import { colors, sizes } from '@/core/constants/theme';
import { formatDate, parseIsoDate, toIsoDate } from '@/core/utils/date';

import type { DateRangeBoundary, DateRangeFieldProps } from './props';
import { styles } from './style';

const CAPTIONS: Record<DateRangeBoundary, string> = {
  from: 'Desde',
  to: 'Hasta',
};

export function DateRangeField({ from, to, onChange, error }: DateRangeFieldProps) {
  const [active, setActive] = useState<DateRangeBoundary | null>(null);
  const values: Record<DateRangeBoundary, string | null> = { from, to };

  const pickerValue = (boundary: DateRangeBoundary): Date => {
    const value = values[boundary];
    return value ? parseIsoDate(value) : new Date();
  };

  const open = (boundary: DateRangeBoundary) => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: pickerValue(boundary),
        mode: 'date',
        onValueChange: (_, date) => onChange(boundary, toIsoDate(date)),
      });
      return;
    }
    setActive((current) => (current === boundary ? null : boundary));
  };

  const renderField = (boundary: DateRangeBoundary) => {
    const value = values[boundary];
    const display = value ? formatDate(value) : 'Seleccionar';
    const invalid = boundary === 'to' && Boolean(error);
    return (
      <Pressable
        key={boundary}
        accessibilityRole="button"
        accessibilityLabel={`${CAPTIONS[boundary]}: ${display}`}
        accessibilityState={{ expanded: active === boundary }}
        onPress={() => open(boundary)}
        style={({ pressed }) => [
          styles.field,
          active === boundary && styles.fieldActive,
          invalid && styles.fieldError,
          pressed && styles.fieldPressed,
        ]}>
        <View style={styles.texts}>
          <Text style={styles.caption}>{CAPTIONS[boundary]}</Text>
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
      {active && Platform.OS !== 'android' ? (
        <View style={styles.picker}>
          <DateTimePicker
            value={pickerValue(active)}
            mode="date"
            display="inline"
            locale={LOCALE}
            accentColor={colors.primary}
            themeVariant="light"
            onValueChange={(_, date) => {
              onChange(active, toIsoDate(date));
              setActive(null);
            }}
          />
        </View>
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
