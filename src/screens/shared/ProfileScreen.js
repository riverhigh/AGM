import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Alert,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../theme';
import { Avatar, Card, TrustBadge, Button } from '../../components/common';
import { useApp } from '../../context/AppContext';
import { SUBSCRIPTION_PLANS } from '../../utils/data';

const MenuItem = ({ emoji, label, sublabel, onPress, danger }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.75}>
    <Text style={styles.menuEmoji}>{emoji}</Text>
    <View style={{ flex: 1 }}>
      <Text style={[styles.menuLabel, danger && { color: Colors.error }]}>{label}</Text>
      {sublabel && <Text style={styles.menuSublabel}>{sublabel}</Text>}
    </View>
    <Text style={styles.menuArrow}>›</Text>
  </TouchableOpacity>
);

export default function ProfileScreen({ navigation }) {
  const { user, userType, logout } = useApp();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: logout },
    ]);
  };

  const currentPlan = SUBSCRIPTION_PLANS[0]; // Free plan

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Profile Card */}
      <View style={styles.profileBg}>
        <View style={styles.profileCard}>
          <Avatar name={user?.fullName} size={80} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.fullName || 'User'}</Text>
            <Text style={styles.profilePhone}>{user?.phone || '—'}</Text>
            <Text style={styles.profileLocation}>📍 {user?.state || 'Abuja (FCT)'}</Text>
            <View style={styles.badgeRow}>
              <TrustBadge level={user?.trustScore || 'bronze'} />
              {user?.isVerified && (
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>✓ Verified</Text>
                </View>
              )}
            </View>
          </View>
          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Stats for artisans */}
        {userType === 'artisan' && (
          <View style={styles.artisanStats}>
            {[
              { label: 'Jobs Done', value: '342' },
              { label: 'Avg Rating', value: '4.9 ⭐' },
              { label: 'Response', value: '< 5m' },
              { label: 'On Time', value: '98%' },
            ].map(s => (
              <View key={s.label} style={styles.statBox}>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Wallet Card */}
      <Card style={styles.walletCard}>
        <View style={styles.walletTop}>
          <View>
            <Text style={styles.walletLabel}>Wallet Balance</Text>
            <Text style={styles.walletAmount}>₦{(user?.wallet || 0).toLocaleString()}</Text>
          </View>
          <Text style={styles.walletEmoji}>💰</Text>
        </View>
        <View style={styles.walletActions}>
          <Button title="Top Up" variant="outline" size="sm" fullWidth={false}
            style={{ flex: 1 }} onPress={() => {}} />
          <Button title="Withdraw" size="sm" fullWidth={false}
            style={{ flex: 1 }} onPress={() => {}} />
        </View>
      </Card>

      {/* Subscription */}
      {userType === 'artisan' && (
        <TouchableOpacity
          style={styles.planCard}
          onPress={() => navigation.navigate('Subscription')}
        >
          <View style={styles.planLeft}>
            <Text style={styles.planBadge}>FREE PLAN</Text>
            <Text style={styles.planTitle}>Upgrade to Pro</Text>
            <Text style={styles.planSub}>Get unlimited bookings & featured listing</Text>
          </View>
          <Text style={styles.planArrow}>🚀</Text>
        </TouchableOpacity>
      )}

      {/* Account Menu */}
      <View style={styles.menuSection}>
        <Text style={styles.menuSectionTitle}>Account</Text>
        <Card style={styles.menuCard}>
          <MenuItem emoji="👤" label="Edit Profile" onPress={() => navigation.navigate('EditProfile')} />
          <MenuItem emoji="🔔" label="Notifications" sublabel="Manage your alerts" onPress={() => {}} />
          <MenuItem emoji="🔒" label="Privacy & Security" onPress={() => {}} />
          {userType === 'artisan' && (
            <MenuItem emoji="🗂️" label="My Portfolio" sublabel="Upload work samples" onPress={() => {}} />
          )}
          <MenuItem emoji="💳" label="Payment Methods" onPress={() => {}} />
          <MenuItem emoji="📍" label="My Addresses" onPress={() => {}} />
        </Card>
      </View>

      <View style={styles.menuSection}>
        <Text style={styles.menuSectionTitle}>Support</Text>
        <Card style={styles.menuCard}>
          <MenuItem emoji="❓" label="Help Center" onPress={() => {}} />
          <MenuItem emoji="💬" label="Contact Support" sublabel="Chat with our team" onPress={() => {}} />
          <MenuItem emoji="⭐" label="Rate the App" onPress={() => {}} />
          <MenuItem emoji="📢" label="Refer a Friend" sublabel="Earn ₦2,000 per referral" onPress={() => {}} />
          <MenuItem emoji="📄" label="Terms & Privacy" onPress={() => {}} />
        </Card>
      </View>

      <View style={styles.menuSection}>
        <Card style={styles.menuCard}>
          <MenuItem emoji="🚪" label="Sign Out" danger onPress={handleLogout} />
        </Card>
      </View>

      <Text style={styles.version}>All Good Market v1.0.0 · Made with ❤️ in Nigeria</Text>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  profileBg: {
    backgroundColor: Colors.primary,
    paddingTop: 52,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    marginBottom: Spacing.md,
  },
  profileInfo: { flex: 1, gap: 3 },
  profileName: { ...Typography.h3, color: '#fff' },
  profilePhone: { ...Typography.body2, color: 'rgba(255,255,255,0.8)' },
  profileLocation: { ...Typography.caption, color: 'rgba(255,255,255,0.7)' },
  badgeRow: { flexDirection: 'row', gap: 8, marginTop: 6 },
  verifiedBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.secondary,
  },
  verifiedText: { fontSize: 11, color: Colors.secondary, fontWeight: '700' },
  editBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  editBtnText: { ...Typography.label, color: '#fff' },

  artisanStats: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  statBox: { flex: 1, alignItems: 'center' },
  statValue: { ...Typography.h5, color: '#fff' },
  statLabel: { ...Typography.caption, color: 'rgba(255,255,255,0.7)', marginTop: 2 },

  walletCard: {
    marginHorizontal: Spacing.md,
    marginTop: -Spacing.lg,
    marginBottom: Spacing.md,
    padding: Spacing.md,
    ...Shadow.md,
  },
  walletTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  walletLabel: { ...Typography.caption, color: Colors.textSecondary },
  walletAmount: { ...Typography.h2, color: Colors.primary },
  walletEmoji: { fontSize: 40 },
  walletActions: { flexDirection: 'row', gap: 10 },

  planCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    backgroundColor: Colors.primaryDark,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    ...Shadow.sm,
  },
  planLeft: { flex: 1 },
  planBadge: {
    fontSize: 10,
    fontWeight: '900',
    color: Colors.secondary,
    letterSpacing: 1,
    marginBottom: 4,
  },
  planTitle: { ...Typography.h5, color: '#fff' },
  planSub: { ...Typography.caption, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  planArrow: { fontSize: 32 },

  menuSection: { marginHorizontal: Spacing.md, marginBottom: Spacing.md },
  menuSectionTitle: {
    ...Typography.label,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  menuCard: { padding: 0, overflow: 'hidden' },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  menuEmoji: { fontSize: 22, width: 28, textAlign: 'center' },
  menuLabel: { ...Typography.body1, color: Colors.textPrimary },
  menuSublabel: { ...Typography.caption, color: Colors.textSecondary, marginTop: 1 },
  menuArrow: { fontSize: 20, color: Colors.textMuted },

  version: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingVertical: Spacing.md,
  },
});
