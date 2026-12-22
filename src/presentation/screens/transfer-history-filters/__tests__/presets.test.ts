import {
  detectPreset,
  getPresetRange,
} from '@/presentation/screens/transfer-history-filters/presets';

const NOW = new Date(2026, 11, 22);

describe('date presets', () => {
  it('computes the last 7 days including today', () => {
    expect(getPresetRange('last7', NOW)).toEqual({ from: '2026-12-16', to: '2026-12-22' });
  });

  it('computes the current month', () => {
    expect(getPresetRange('month', NOW)).toEqual({ from: '2026-12-01', to: '2026-12-31' });
    expect(getPresetRange('month', new Date(2028, 1, 10))).toEqual({
      from: '2028-02-01',
      to: '2028-02-29',
    });
  });

  it('detects the preset that matches a range', () => {
    expect(detectPreset(null, null, NOW)).toBeNull();
    expect(detectPreset('2026-12-16', '2026-12-22', NOW)).toBe('last7');
    expect(detectPreset('2026-12-01', '2026-12-31', NOW)).toBe('month');
    expect(detectPreset('2026-12-05', null, NOW)).toBe('custom');
  });
});
