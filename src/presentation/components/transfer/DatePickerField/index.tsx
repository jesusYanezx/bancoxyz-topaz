import Ionicons from '@expo/vector-icons/Ionicons';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

import { LOCALE } from '@/core/constants/app';
import { colors, sizes } from '@/core/constants/theme';
import { formatDate, parseIsoDate, toIsoDate } from '@/core/utils/date';

import type { DatePickerFieldProps } from './props';
import { styles } from './style';

export function DatePickerField({
  label,
  value,
  onChange,
  minimumDate,
  placeholder = 'Selecciona una fecha',
  error,
  disabled = false,
}: DatePickerFieldProps) {
  const [open, setOpen] = useState(false);
  const selectedDate = value ? parseIsoDate(value) : minimumDate;
  const displayValue = value ? formatDate(value) : placeholder;

  const select = (date: Date) => onChange(toIsoDate(date));

  const handlePress = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: selectedDate,
        mode: 'date',
        minimumDate,
        onValueChange: (_, date) => select(date),
      });
      return;
    }
    setOpen((current) => !current);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${displayValue}`}
        accessibilityHint={error}
        accessibilityState={{ expanded: open, disabled }}
        disabled={disabled}
        onPress={handlePress}
        style={({ pressed }) => [
          styles.field,
          open && styles.fieldOpen,
          error ? styles.fieldError : null,
          pressed && styles.fieldPressed,
        ]}>
        <Text style={[styles.value, !value && styles.placeholder]}>{displayValue}</Text>
        <Ionicons name="calendar-outline" size={sizes.iconMd} color={colors.icon} />
      </Pressable>
      {open && Platform.OS !== 'android' ? (
        <View style={styles.picker}>
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="inline"
            locale={LOCALE}
            minimumDate={minimumDate}
            accentColor={colors.primary}
            themeVariant="light"
            onValueChange={(_, date) => {
              select(date);
              setOpen(false);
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
