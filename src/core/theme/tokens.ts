export const lightTheme = {
  colors: {
    primary: '#1E3A8A',
    secondary: '#F3F4F6',
    accent: '#22C55E',
    danger: '#EF4444',
    text: '#0F172A',
    subText: '#475569',
    background: '#F8FAFC',
    card: '#FFFFFF',
    border: '#E2E8F0'
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 18
  }
};

export const darkTheme = {
  colors: {
    primary: '#3B82F6',
    secondary: '#1E293B',
    accent: '#22C55E',
    danger: '#F87171',
    text: '#E2E8F0',
    subText: '#94A3B8',
    background: '#0F172A',
    card: '#1E293B',
    border: '#334155'
  },
  spacing: lightTheme.spacing,
  radius: lightTheme.radius
};

export type AppTheme = typeof lightTheme;
