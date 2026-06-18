export const Colors = {
  // Brand
  primary: '#1A6B3C',       // Deep Nigerian green
  primaryLight: '#2D9B5A',
  primaryDark: '#0F4526',
  secondary: '#F5A623',     // Warm gold/amber
  secondaryLight: '#F7C060',
  accent: '#E8F5EE',        // Light green background

  // UI
  background: '#F8F9FA',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  border: '#E0E0E0',
  divider: '#F0F0F0',

  // Text
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textInverse: '#FFFFFF',
  textLink: '#1A6B3C',

  // Status
  success: '#16A34A',
  warning: '#D97706',
  error: '#DC2626',
  info: '#2563EB',

  // Trust Score
  bronze: '#CD7F32',
  silver: '#A8A9AD',
  gold: '#FFD700',
  platinum: '#E5E4E2',

  // Booking Status
  booked: '#2563EB',
  accepted: '#7C3AED',
  onTheWay: '#D97706',
  working: '#F59E0B',
  completed: '#16A34A',
  cancelled: '#DC2626',

  // Misc
  overlay: 'rgba(0,0,0,0.5)',
  shimmer: '#E8E8E8',
  sos: '#DC2626',
};

export const Typography = {
  h1: { fontSize: 28, fontWeight: '800', lineHeight: 36 },
  h2: { fontSize: 24, fontWeight: '700', lineHeight: 32 },
  h3: { fontSize: 20, fontWeight: '700', lineHeight: 28 },
  h4: { fontSize: 18, fontWeight: '600', lineHeight: 24 },
  h5: { fontSize: 16, fontWeight: '600', lineHeight: 22 },
  body1: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  body2: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
  label: { fontSize: 13, fontWeight: '500', lineHeight: 18 },
  button: { fontSize: 15, fontWeight: '700', lineHeight: 20 },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
};
