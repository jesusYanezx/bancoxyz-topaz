export const colors = {
  primary: '#0B3D91',
  primaryDark: '#072A66',
  primaryLight: '#E8EEF9',
  secondary: '#00A86B',
  background: '#F5F7FB',
  surface: '#FFFFFF',
  text: '#1A1F36',
  textSecondary: '#5B6478',
  textInverse: '#FFFFFF',
  border: '#D9DEE8',
  error: '#D92D20',
  success: '#039855',
  warning: '#F79009',
  disabled: '#A8B0C0',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  full: 999,
} as const;

export const typography = {
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { fontSize: 18, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  caption: { fontSize: 13, fontWeight: '400' },
  button: { fontSize: 16, fontWeight: '600' },
} as const;

export const theme = { colors, spacing, radius, typography } as const;
