export const Colors = {
  primary: '#1A6B3C',
  primaryDark: '#0F4A2A',
  primaryLight: '#2D8A55',
  secondary: '#F5A623',
  accent: '#E8F5EE',
  background: '#F8F9FA',
  surface: '#FFFFFF',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textInverse: '#FFFFFF',
  border: '#E5E7EB',
  divider: '#F3F4F6',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  info: '#3B82F6',
  sos: '#DC2626',
  bronze: '#CD7F32',
  silver: '#A8A9AD',
  gold: '#FFD700',
  booked: '#3B82F6',
  accepted: '#8B5CF6',
  onTheWay: '#F59E0B',
  working: '#10B981',
  completed: '#1A6B3C',
  cancelled: '#EF4444',
};

export const Typography = {
  h1: { fontSize: 32, fontWeight: '900', letterSpacing: -0.5 },
  h2: { fontSize: 26, fontWeight: '800', letterSpacing: -0.3 },
  h3: { fontSize: 22, fontWeight: '700', letterSpacing: -0.2 },
  h4: { fontSize: 18, fontWeight: '700' },
  h5: { fontSize: 15, fontWeight: '700' },
  body1: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  body2: { fontSize: 13, fontWeight: '400', lineHeight: 20 },
  label: { fontSize: 13, fontWeight: '600' },
  caption: { fontSize: 11, fontWeight: '400' },
  button: { fontSize: 15, fontWeight: '700' },
};

export const Spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
};

export const Radius = {
  sm: 6, md: 10, lg: 16, xl: 24, full: 999,
};

export const Shadow = {
  sm: {
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  md: {
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08, shadowRadius: 12, elevation: 4,
  },
  lg: {
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12, shadowRadius: 20, elevation: 8,
  },
};
