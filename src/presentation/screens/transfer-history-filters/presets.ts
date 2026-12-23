import { addDays, endOfMonth, startOfMonth, toIsoDate } from '@/core/utils/date';

export type DatePreset = 'last7' | 'month' | 'custom';

export interface DateRange {
  from: string;
  to: string;
}

export const DATE_PRESET_LABEL_KEYS = {
  last7: 'filters.presets.last7',
  month: 'filters.presets.month',
  custom: 'filters.presets.custom',
} as const satisfies Record<DatePreset, string>;

export const getPresetRange = (preset: Exclude<DatePreset, 'custom'>, now: Date): DateRange => {
  if (preset === 'last7') {
    return { from: toIsoDate(addDays(now, -6)), to: toIsoDate(now) };
  }
  return { from: toIsoDate(startOfMonth(now)), to: toIsoDate(endOfMonth(now)) };
};

export const detectPreset = (
  from: string | null,
  to: string | null,
  now: Date,
): DatePreset | null => {
  if (!from && !to) return null;
  for (const preset of ['last7', 'month'] as const) {
    const range = getPresetRange(preset, now);
    if (range.from === from && range.to === to) return preset;
  }
  return 'custom';
};
