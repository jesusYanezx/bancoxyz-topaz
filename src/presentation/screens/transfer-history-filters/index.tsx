import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TRANSFER_CURRENCY } from '@/core/constants/app';
import { t } from '@/core/i18n';
import { colors, sizes, spacing } from '@/core/constants/theme';
import { formatAmountInput, parseAmountInput } from '@/core/utils/currency';
import type { TransferFilters } from '@/domain/entities/TransferFilters';
import {
  hasTransferFiltersErrors,
  validateTransferFilters,
} from '@/domain/validators/transferFiltersValidator';
import { DateRangeField } from '@/presentation/components/history/DateRangeField';
import type { DateRangeBoundary } from '@/presentation/components/history/DateRangeField/props';
import { Button } from '@/presentation/components/ui/Button';
import { ChoiceChip } from '@/presentation/components/ui/ChoiceChip';
import { Input } from '@/presentation/components/ui/Input';
import { SearchInput } from '@/presentation/components/ui/SearchInput';
import {
  parseHistoryParams,
  toHistoryParams,
  type HistoryParams,
} from '@/presentation/navigation/history-params';

import {
  DATE_PRESET_LABEL_KEYS,
  detectPreset,
  getPresetRange,
  type DatePreset,
} from './presets';
import { styles } from './styles';
import { getFiltersErrorMessage } from '@/presentation/formatters/validation';

const PRESETS: DatePreset[] = ['last7', 'month', 'custom'];

const toAmountText = (value: number | null): string =>
  value === null ? '' : formatAmountInput(String(value), 0);

export default function TransferHistoryFiltersScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { q, min, max, from, to } = useLocalSearchParams<Partial<HistoryParams>>();
  const [initial] = useState(() => parseHistoryParams({ q, min, max, from, to }));
  const [now] = useState(() => new Date());

  const [payee, setPayee] = useState(initial.payee);
  const [minText, setMinText] = useState(toAmountText(initial.minValue));
  const [maxText, setMaxText] = useState(toAmountText(initial.maxValue));
  const [fromDate, setFromDate] = useState(initial.fromDate);
  const [toDate, setToDate] = useState(initial.toDate);
  const [preset, setPreset] = useState<DatePreset | null>(() =>
    detectPreset(initial.fromDate, initial.toDate, now),
  );

  const filters: TransferFilters = {
    payee,
    minValue: parseAmountInput(minText),
    maxValue: parseAmountInput(maxText),
    fromDate,
    toDate,
  };
  const errors = validateTransferFilters(filters);

  const selectPreset = (next: DatePreset) => {
    if (next === preset) {
      setPreset(null);
      setFromDate(null);
      setToDate(null);
      return;
    }
    setPreset(next);
    if (next !== 'custom') {
      const range = getPresetRange(next, now);
      setFromDate(range.from);
      setToDate(range.to);
    }
  };

  const changeDate = (boundary: DateRangeBoundary, date: string) => {
    setPreset('custom');
    if (boundary === 'from') setFromDate(date);
    else setToDate(date);
  };

  const clearAll = () => {
    setPayee('');
    setMinText('');
    setMaxText('');
    setFromDate(null);
    setToDate(null);
    setPreset(null);
  };

  const apply = () =>
    router.dismissTo({ pathname: '/transfer-history', params: toHistoryParams(filters) });

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + spacing[4] }]}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          {t('filters.title')}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('filters.close')}
          onPress={() => router.back()}
          style={({ pressed }) => [styles.close, pressed && styles.closePressed]}>
          <Ionicons name="close" size={sizes.iconLg} color={colors.icon} />
        </Pressable>
      </View>

      <View style={styles.group}>
        <Text style={styles.label}>{t('filters.payee')}</Text>
        <SearchInput
          value={payee}
          onChangeText={setPayee}
          placeholder={t('filters.payeePlaceholder')}
          accessibilityLabel={t('filters.payee')}
        />
      </View>

      <View style={styles.group}>
        <Text style={styles.label}>{t('filters.value', { currency: TRANSFER_CURRENCY })}</Text>
        <View style={styles.row}>
          <Input
            containerStyle={styles.half}
            label={t('filters.min')}
            value={minText}
            onChangeText={(text) => setMinText(formatAmountInput(text, 0))}
            keyboardType="number-pad"
            placeholder={t('filters.minPlaceholder')}
          />
          <Input
            containerStyle={styles.half}
            label={t('filters.max')}
            value={maxText}
            onChangeText={(text) => setMaxText(formatAmountInput(text, 0))}
            keyboardType="number-pad"
            placeholder={t('filters.maxPlaceholder')}
            error={getFiltersErrorMessage(errors.maxValue)}
          />
        </View>
      </View>

      <View style={styles.group}>
        <Text style={styles.label}>{t('filters.date')}</Text>
        <View style={styles.presets} accessibilityRole="radiogroup">
          {PRESETS.map((option) => (
            <ChoiceChip
              key={option}
              label={t(DATE_PRESET_LABEL_KEYS[option])}
              selected={preset === option}
              onPress={() => selectPreset(option)}
            />
          ))}
        </View>
        <DateRangeField from={fromDate} to={toDate} onChange={changeDate} error={getFiltersErrorMessage(errors.toDate)} />
      </View>

      <View style={styles.actions}>
        <Button title={t('filters.clear')} variant="secondary" style={styles.clear} onPress={clearAll} />
        <Button
          title={t('filters.apply')}
          style={styles.apply}
          disabled={hasTransferFiltersErrors(errors)}
          onPress={apply}
        />
      </View>
    </View>
  );
}
