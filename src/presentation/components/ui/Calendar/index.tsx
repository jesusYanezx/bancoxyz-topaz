import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { colors, sizes } from '@/core/constants/theme';
import { t } from '@/core/i18n';
import {
  addMonths,
  formatLongDate,
  formatMonthYear,
  getMonthWeeks,
  isSameDay,
  isSameMonth,
  parseIsoDate,
  startOfDay,
  startOfMonth,
  toIsoDate,
} from '@/core/utils/date';

import type { CalendarProps } from './props';
import { styles } from './style';

export function Calendar({ value, onSelect, minimumDate, maximumDate }: CalendarProps) {
  const selected = value ? parseIsoDate(value) : null;
  const [month, setMonth] = useState(() => startOfMonth(selected ?? minimumDate ?? new Date()));
  const today = startOfDay(new Date());
  const min = minimumDate ? startOfDay(minimumDate) : null;
  const max = maximumDate ? startOfDay(maximumDate) : null;

  const canGoBack = !min || !isSameMonth(month, min);
  const canGoForward = !max || !isSameMonth(month, max);

  const isDisabled = (date: Date) => (min !== null && date < min) || (max !== null && date > max);

  const renderNavButton = (direction: -1 | 1, enabled: boolean) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t(direction === -1 ? 'calendar.previousMonth' : 'calendar.nextMonth')}
      accessibilityState={{ disabled: !enabled }}
      disabled={!enabled}
      onPress={() => setMonth((current) => addMonths(current, direction))}
      style={({ pressed }) => [styles.navButton, pressed && styles.navButtonPressed]}>
      <Ionicons
        name={direction === -1 ? 'chevron-back' : 'chevron-forward'}
        size={sizes.iconMd}
        color={enabled ? colors.primary : colors.textTertiary}
      />
    </Pressable>
  );

  const renderDay = (date: Date | null, index: number) => {
    if (!date) return <View key={`empty-${index}`} style={styles.cell} />;

    const disabled = isDisabled(date);
    const isSelected = selected !== null && isSameDay(date, selected);
    const isToday = isSameDay(date, today);

    return (
      <View key={toIsoDate(date)} style={styles.cell}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isToday ? t('calendar.todayLabel', { date: formatLongDate(date) }) : formatLongDate(date)
          }
          accessibilityState={{ selected: isSelected, disabled }}
          disabled={disabled}
          onPress={() => onSelect(toIsoDate(date))}
          style={({ pressed }) => [
            styles.day,
            isToday && !isSelected && styles.dayToday,
            pressed && !isSelected && styles.dayPressed,
            isSelected && styles.daySelected,
          ]}>
          <Text
            style={[
              styles.dayLabel,
              isToday && styles.dayLabelToday,
              isSelected && styles.dayLabelSelected,
              disabled && styles.dayLabelDisabled,
            ]}>
            {date.getDate()}
          </Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header" accessibilityLiveRegion="polite">
          {formatMonthYear(month)}
        </Text>
        <View style={styles.navigation}>
          {renderNavButton(-1, canGoBack)}
          {renderNavButton(1, canGoForward)}
        </View>
      </View>
      <View style={styles.row} importantForAccessibility="no-hide-descendants">
        {t('calendar.weekdays')
          .split(',')
          .map((initial, index) => (
          <View key={index} style={styles.cell} accessibilityElementsHidden>
            <Text style={styles.weekday}>{initial}</Text>
          </View>
        ))}
      </View>
      {getMonthWeeks(month).map((week, weekIndex) => (
        <View key={weekIndex} style={styles.row}>
          {week.map((date, dayIndex) => renderDay(date, weekIndex * 7 + dayIndex))}
        </View>
      ))}
    </View>
  );
}
