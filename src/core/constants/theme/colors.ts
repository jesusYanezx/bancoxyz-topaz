export const palette = {
  primary900: '#082F38',
  primary700: '#0F4C5C',
  primary500: '#1C6E80',
  primary300: '#7FC4D3',
  primary100: '#D5E8EC',
  primary50: '#EEF6F8',

  ink: '#0E1A1F',
  ink2: '#4F6068',
  ink3: '#6B7C83',
  borderStrong: '#B8C4C9',
  border: '#DCE3E6',
  background: '#F4F6F7',
  white: '#FFFFFF',

  neutral100: '#EEF1F2',
  neutral200: '#E4EAEC',
  neutral500: '#5F7077',

  success: '#16794C',
  successBg: '#E3F4EA',
  error: '#C62F2F',
  errorBg: '#FDECEC',
  errorText: '#8F1F1F',
  scheduled: '#8A5A00',
  scheduledBg: '#FFF3DC',
  scheduledText: '#6B4600',
  amber: '#F2A93B',
  amberIcon: '#B57A00',

  onPrimaryMuted: '#C4E2E9',
} as const;

export const colors = {
  primary: palette.primary700,
  primaryPressed: palette.primary900,
  primaryMuted: palette.primary500,
  primaryAccent: palette.primary300,
  primarySoft: palette.primary100,
  primarySubtle: palette.primary50,

  background: palette.background,
  surface: palette.white,
  surfaceMuted: palette.neutral100,
  surfaceSunken: palette.neutral200,
  overlay: 'rgba(14, 26, 31, 0.52)',

  text: palette.ink,
  textSecondary: palette.ink2,
  textTertiary: palette.ink3,
  textInverse: palette.white,
  textOnPrimaryMuted: palette.onPrimaryMuted,
  onPrimaryOverlay: 'rgba(255, 255, 255, 0.16)',
  textDisabled: palette.neutral500,

  border: palette.border,
  borderStrong: palette.borderStrong,
  divider: palette.neutral100,
  focusRing: palette.primary100,

  disabledBackground: palette.border,

  success: palette.success,
  successBackground: palette.successBg,

  error: palette.error,
  errorBackground: palette.errorBg,
  errorText: palette.errorText,

  scheduled: palette.scheduled,
  scheduledBackground: palette.scheduledBg,
  scheduledText: palette.scheduledText,
  scheduledAccent: palette.amber,
  scheduledIcon: palette.amberIcon,

  icon: palette.ink2,
  iconInactive: palette.ink3,
} as const;

export type ColorToken = keyof typeof colors;
