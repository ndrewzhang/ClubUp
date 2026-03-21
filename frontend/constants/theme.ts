import { Platform } from 'react-native';

export const colors = {
  green: {
    primary: '#1B4332',
    light: '#40916C',
    muted: '#E8F5ED',
  },
  gold: '#C9A84C',
  cream: '#F9F6F1',
  charcoal: '#111111',
  gray: {
    light: '#E8E8E8',
    lighter: '#F4F4F4',
    mid: '#C4C4C4',
    dark: '#6B7280',
  },
  white: '#FFFFFF',
  error: '#EF4444',
};

export const fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }) as string,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const typography = {
  h1: { fontSize: 32, fontWeight: '700' as const, lineHeight: 40 },
  h2: { fontSize: 24, fontWeight: '600' as const, lineHeight: 32 },
  h3: { fontSize: 18, fontWeight: '600' as const, lineHeight: 26 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodySmall: { fontSize: 13, fontWeight: '400' as const, lineHeight: 19 },
  caption: { fontSize: 11, fontWeight: '400' as const, lineHeight: 15 },
};
