import React from 'react';
import {
  View, Text, TouchableOpacity, ActivityIndicator,
  StyleSheet, TextInput, Image,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../theme';

// ── Button ────────────────────────────────────────────────────────────────────
export const Button = ({
  title, onPress, variant = 'primary', size = 'md',
  loading, disabled, style, icon, fullWidth = true,
}) => {
  const isOutline = variant === 'outline';
  const isGhost = variant === 'ghost';
  const isDanger = variant === 'danger';

  const bgColor = isOutline || isGhost ? 'transparent'
    : isDanger ? Colors.error
    : Colors.primary;

  const textColor = isOutline ? Colors.primary
    : isGhost ? Colors.textSecondary
    : Colors.textInverse;

  const borderColor = isOutline ? Colors.primary : 'transparent';
  const height = size === 'sm' ? 40 : size === 'lg' ? 56 : 48;
  const fontSize = size === 'sm' ? 13 : size === 'lg' ? 16 : 15;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      style={[
        styles.btn,
        { backgroundColor: bgColor, borderColor, height },
        fullWidth && { width: '100%' },
        (disabled || loading) && { opacity: 0.6 },
        style,
      ]}
    >
      {loading
        ? <ActivityIndicator color={textColor} size="small" />
        : <Text style={[styles.btnText, { color: textColor, fontSize }]}>{title}</Text>
      }
    </TouchableOpacity>
  );
};

// ── Input ─────────────────────────────────────────────────────────────────────
export const Input = ({
  label, placeholder, value, onChangeText, secureTextEntry,
  keyboardType, error, leftIcon, rightIcon, multiline, numberOfLines,
  editable = true, style,
}) => (
  <View style={[styles.inputWrapper, style]}>
    {label && <Text style={styles.inputLabel}>{label}</Text>}
    <View style={[
      styles.inputContainer,
      error && { borderColor: Colors.error },
      !editable && { backgroundColor: Colors.background },
    ]}>
      {leftIcon && <View style={styles.inputIcon}>{leftIcon}</View>}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={Colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={numberOfLines}
        editable={editable}
        style={[
          styles.input,
          leftIcon && { paddingLeft: 0 },
          multiline && { height: 90, textAlignVertical: 'top', paddingTop: 10 },
        ]}
      />
      {rightIcon && <View style={styles.inputIcon}>{rightIcon}</View>}
    </View>
    {error && <Text style={styles.inputError}>{error}</Text>}
  </View>
);

// ── Avatar ────────────────────────────────────────────────────────────────────
export const Avatar = ({ name, size = 48, uri, style }) => {
  const initials = name
    ? name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '?';
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }, style]}>
      {uri
        ? <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />
        : <Text style={[styles.avatarText, { fontSize: size * 0.38 }]}>{initials}</Text>
      }
    </View>
  );
};

// ── Badge ─────────────────────────────────────────────────────────────────────
export const Badge = ({ label, color = Colors.primary, textColor = '#fff', style }) => (
  <View style={[styles.badge, { backgroundColor: color }, style]}>
    <Text style={[styles.badgeText, { color: textColor }]}>{label}</Text>
  </View>
);

// ── TrustBadge ────────────────────────────────────────────────────────────────
export const TrustBadge = ({ level }) => {
  const config = {
    bronze: { color: Colors.bronze, label: '🥉 Bronze' },
    silver: { color: Colors.silver, label: '🥈 Silver' },
    gold: { color: Colors.gold, label: '🥇 Gold' },
    platinum: { color: '#5F9EA0', label: '💎 Platinum' },
  };
  const c = config[level] || config.bronze;
  return (
    <View style={[styles.trustBadge, { borderColor: c.color }]}>
      <Text style={[styles.trustBadgeText, { color: c.color }]}>{c.label}</Text>
    </View>
  );
};

// ── Card ──────────────────────────────────────────────────────────────────────
export const Card = ({ children, style, onPress }) => {
  const Wrapper = onPress ? TouchableOpacity : View;
  return (
    <Wrapper
      onPress={onPress}
      activeOpacity={0.95}
      style={[styles.card, Shadow.sm, style]}
    >
      {children}
    </Wrapper>
  );
};

// ── SectionHeader ─────────────────────────────────────────────────────────────
export const SectionHeader = ({ title, actionLabel, onAction }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {onAction && (
      <TouchableOpacity onPress={onAction}>
        <Text style={styles.sectionAction}>{actionLabel || 'See all'}</Text>
      </TouchableOpacity>
    )}
  </View>
);

// ── EmptyState ────────────────────────────────────────────────────────────────
export const EmptyState = ({ emoji, title, subtitle, action, actionLabel }) => (
  <View style={styles.emptyState}>
    <Text style={styles.emptyEmoji}>{emoji || '📭'}</Text>
    <Text style={styles.emptyTitle}>{title}</Text>
    {subtitle && <Text style={styles.emptySubtitle}>{subtitle}</Text>}
    {action && (
      <Button title={actionLabel || 'Get Started'} onPress={action}
        fullWidth={false} style={{ marginTop: Spacing.lg, paddingHorizontal: 32 }} />
    )}
  </View>
);

// ── StatusChip ────────────────────────────────────────────────────────────────
export const StatusChip = ({ status }) => {
  const config = {
    booked: { color: Colors.booked, label: 'Booked' },
    accepted: { color: Colors.accepted, label: 'Accepted' },
    on_the_way: { color: Colors.onTheWay, label: 'On The Way' },
    working: { color: Colors.working, label: 'Working' },
    completed: { color: Colors.completed, label: 'Completed' },
    cancelled: { color: Colors.cancelled, label: 'Cancelled' },
    pending: { color: Colors.textSecondary, label: 'Pending' },
  };
  const c = config[status] || config.pending;
  return (
    <View style={[styles.statusChip, { backgroundColor: c.color + '20', borderColor: c.color }]}>
      <View style={[styles.statusDot, { backgroundColor: c.color }]} />
      <Text style={[styles.statusLabel, { color: c.color }]}>{c.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  // Button
  btn: {
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    paddingHorizontal: Spacing.lg,
  },
  btnText: {
    ...Typography.button,
    letterSpacing: 0.3,
  },

  // Input
  inputWrapper: { marginBottom: Spacing.md },
  inputLabel: {
    ...Typography.label,
    color: Colors.textPrimary,
    marginBottom: 6,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    minHeight: 50,
  },
  inputIcon: { marginRight: 8 },
  input: {
    flex: 1,
    ...Typography.body1,
    color: Colors.textPrimary,
    padding: 0,
  },
  inputError: {
    ...Typography.caption,
    color: Colors.error,
    marginTop: 4,
    marginLeft: 2,
  },

  // Avatar
  avatar: {
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarText: {
    color: Colors.textInverse,
    fontWeight: '700',
  },

  // Badge
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Trust Badge
  trustBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1.5,
  },
  trustBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },

  // Card
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },

  // SectionHeader
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h5,
    color: Colors.textPrimary,
  },
  sectionAction: {
    ...Typography.label,
    color: Colors.primary,
  },

  // EmptyState
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.xl,
  },
  emptyEmoji: { fontSize: 56, marginBottom: Spacing.md },
  emptyTitle: {
    ...Typography.h4,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    ...Typography.body2,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },

  // StatusChip
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 1,
    gap: 5,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
});
