import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Keyboard, Pressable, Text, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';
import { t } from '@/core/i18n';
import { formatDate } from '@/core/utils/date';
import { Calendar } from '@/presentation/components/ui/Calendar';

import type { DatePickerFieldProps } from './props';
import { styles } from './style';

export function DatePickerField({
  label,
  value,
  onChange,
  minimumDate,
  placeholder = t('transfer.datePlaceholder'),
  error,
  disabled = false,
  onOpen,
}: DatePickerFieldProps) {
  const [open, setOpen] = useState(false);
  const displayValue = value ? formatDate(value) : placeholder;

  const handlePress = () => {
    Keyboard.dismiss();
    if (!open) onOpen?.();
    setOpen(!open);
  };

  const select = (date: string) => {
    onChange(date);
    setOpen(false);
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
      {open ? <Calendar value={value} onSelect={select} minimumDate={minimumDate} /> : null}
      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle-outline" size={sizes.iconSm - 2} color={colors.error} />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}
