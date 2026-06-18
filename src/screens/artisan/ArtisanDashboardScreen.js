import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../theme';
import { Avatar, Badge, Card, SectionHeader, StatusChip, TrustBadge } from '../../components/common';
import { useApp } from '../../context/AppContext';
import { bookingService } from '../../services/bookingService';
import { artisanService } from '../../services/artisanService';

const EarningsCard = ({ period, amount, change }) => (
  <View style={styles.earningsCard}>
    <Text style={styles.earningsPeriod}>{period}</Text>
    <Text style={styles.earningsAmount}>{amount}</Text>
    <Text style={[styles.earningsChange, { color: change >= 0 ? Colors.success : Colors.error }]}>
      {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
    </Text>
  </View>
);

const IncomingBookingCard = ({ booking, onAccept, onReject }) => (
  <Card style={styles.incomingCard}>
    <View style={styles.incomingHeader}>
      <Avatar name={booking.customerName} size={42} />
      <View style={{ flex: 1 }}>
        <Text style={styles.customerName}>{booking.customerName}</Text>
        <Text style={styles.bookingService}>{booking.service}</Text>
        <Text style={styles.bookingDetails}>📅 {booking.date} at {booking.time}</Text>
        <Text style={styles.bookingDetails}>📍 {booking.location}</Text>
      </View>
      <Text style={styles.bookingPrice}>{booking.price}</Text>
    </View>
    {booking.note && (
      <View style={styles.noteBox}>
        <Text style={styles.noteText}>💬 "{booking.note}"</Text>
      </View>
    )}
    <View style={styles.incomingActions}>
      <TouchableOpacity style={styles.rejectBtn} onPress={() => onReject(booking.id)}>
        <Text style={styles.rejectBtnText}>✕ Decline</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.acceptBtn} onPress={() => onAccept(booking.id)}>
        <Text style={styles.acceptBtnText}>✓ Accept</Text>
      </TouchableOpacity>
    </View>
  </Card>
);

const INCOMING_BOOKINGS = [
  {
    id: 'ib1',
    customerName: 'Ngozi Adeleke',
    service: 'Electrical Repairs',
    date: 'Tomorrow, Jun 19',
    time: '9:00 AM',
    location: 'Wuse 2, Abuja',
    price: '₦15,000',
    note: 'Need to fix ceiling fan and replace 2 sockets in the kitchen.',
  },
  {
    id: 'ib2',
    customerName: 'Emeka Okoro',
    service: 'Electrical Installation',
    date: 'Sat Jun 21',
    time: '2:00 PM',
    location: 'Garki, Abuja',
    price: '₦25,000',
    note: null,
  },
];

export default function ArtisanDashboardScreen({ navigation }) {
  const { user, updateUser } = useApp();
  const [incomingBookings, setIncomingBookings] = useState([]);
  const [todayJobs, setTodayJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAvailable, setIsAvailable] = useState(user?.is_available ?? true);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const bookings = await bookingService.getMyBookings();
      const incoming = bookings.filter(b => b.status === 'booked');
      const today = bookings.filter(b => b.status === 'accepted' || b.status === 'on_the_way' || b.status === 'working');
      
      setIncomingBookings(incoming);
      setTodayJobs(today);
    } catch (e) {
      console.log('Error loading dashboard', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadDashboard();
    }, [loadDashboard])
  );

  const toggleAvail = async () => {
    const newAvail = !isAvailable;
    setIsAvailable(newAvail);
    try {
      await artisanService.toggleAvailability(user.id, newAvail);
      updateUser({ is_available: newAvail });
    } catch (e) {
      setIsAvailable(!newAvail); // Revert
    }
  };

  const handleAccept = async (id) => {
    try {
      await bookingService.updateStatus(id, 'accepted');
      loadDashboard();
    } catch (e) {}
  };

  const handleReject = async (id) => {
    try {
      await bookingService.updateStatus(id, 'cancelled');
      loadDashboard();
    } catch (e) {}
  };

  const firstName = user?.full_name?.split(' ')[0] || 'Pro';

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.nameText}>{firstName} 🛠️</Text>
          </View>
          <View style={styles.headerRight}>
            <TrustBadge level={user?.trustScore || 'bronze'} />
            <Avatar name={user?.fullName} size={44} />
          </View>
        </View>

        {/* Availability Toggle */}
        <TouchableOpacity
          style={[styles.availToggle, isAvailable && styles.availToggleOn]}
          onPress={toggleAvail}
        >
          <View style={[styles.toggleDot, isAvailable && styles.toggleDotOn]} />
          <Text style={styles.toggleText}>
            {isAvailable ? '🟢 You are Available' : '🔴 You are Offline'}
          </Text>
        </TouchableOpacity>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          {[
            { label: 'Today\'s Jobs', value: '3', icon: '🔧' },
            { label: 'Rating', value: '4.9 ⭐', icon: '' },
            { label: 'Wallet', value: '₦45,200', icon: '💰' },
          ].map(s => (
            <View key={s.label} style={styles.quickStat}>
              <Text style={styles.quickStatValue}>{s.value}</Text>
              <Text style={styles.quickStatLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Earnings */}
      <SectionHeader
        title="Earnings Overview"
        actionLabel="Full report"
        onAction={() => navigation.navigate('Earnings')}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.earningsRow}
      >
        <EarningsCard period="Today" amount="₦12,000" change={15} />
        <EarningsCard period="This Week" amount="₦67,500" change={8} />
        <EarningsCard period="This Month" amount="₦245,000" change={22} />
        <EarningsCard period="Total" amount="₦1.2M" change={34} />
      </ScrollView>

      {/* Incoming Bookings */}
      {incomingBookings.length > 0 && (
        <>
          <SectionHeader
            title={`Incoming Requests (${incomingBookings.length})`}
          />
          <View style={styles.section}>
            {incomingBookings.map(b => (
              <IncomingBookingCard
                key={b.id}
                booking={b}
                onAccept={handleAccept}
                onReject={handleReject}
              />
            ))}
          </View>
        </>
      )}

      {/* Today's Schedule */}
      <SectionHeader title="Today's Schedule" />
      <View style={styles.section}>
        {todayJobs.length === 0 ? (
          <Text style={{ textAlign: 'center', color: Colors.textSecondary, padding: 20 }}>No active jobs today.</Text>
        ) : (
          todayJobs.map((job, i) => (
            <View key={i} style={styles.scheduleItem}>
              <View style={styles.timeBlock}>
                <Text style={styles.scheduleTime}>{job.time}</Text>
              </View>
              <View style={styles.scheduleInfo}>
                <Text style={styles.scheduleName}>{job.customer_name}</Text>
                <Text style={styles.scheduleService}>{job.note || 'No note'}</Text>
              </View>
              <StatusChip status={job.status} />
            </View>
          ))
        )}
      </View>

      {/* Quick Actions */}
      <SectionHeader title="Quick Actions" />
      <View style={styles.quickActions}>
        {[
          { emoji: '📋', label: 'Update Profile', screen: 'ArtisanProfile' },
          { emoji: '💳', label: 'Withdraw Funds', screen: 'Wallet' },
          { emoji: '👥', label: 'My Customers', screen: 'Customers' },
          { emoji: '📊', label: 'Analytics', screen: 'Analytics' },
          { emoji: '⭐', label: 'Reviews', screen: 'Reviews' },
          { emoji: '🎓', label: 'Get Certified', screen: 'Academy' },
        ].map(a => (
          <TouchableOpacity
            key={a.label}
            style={styles.quickAction}
            onPress={() => navigation.navigate(a.screen)}
          >
            <Text style={styles.quickActionEmoji}>{a.emoji}</Text>
            <Text style={styles.quickActionLabel}>{a.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Subscription Upsell */}
      <TouchableOpacity
        style={styles.upsellCard}
        onPress={() => navigation.navigate('Subscription')}
      >
        <View>
          <Text style={styles.upsellTitle}>Upgrade to Pro 🚀</Text>
          <Text style={styles.upsellSub}>Unlimited bookings + featured listing for ₦5,000/month</Text>
        </View>
        <Text style={styles.upsellArrow}>›</Text>
      </TouchableOpacity>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  header: {
    backgroundColor: Colors.primary,
    paddingTop: 52,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.lg,
    marginBottom: Spacing.md,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  welcomeText: { ...Typography.body2, color: 'rgba(255,255,255,0.75)' },
  nameText: { ...Typography.h2, color: '#fff' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  availToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: Radius.md,
    padding: 12,
    marginBottom: Spacing.md,
  },
  availToggleOn: { backgroundColor: 'rgba(22, 163, 74, 0.3)' },
  toggleDot: {
    width: 12, height: 12, borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  toggleDotOn: { backgroundColor: '#4ade80' },
  toggleText: { ...Typography.label, color: '#fff' },

  quickStats: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  quickStat: { flex: 1, alignItems: 'center' },
  quickStatValue: { ...Typography.h4, color: '#fff' },
  quickStatLabel: { ...Typography.caption, color: 'rgba(255,255,255,0.7)', marginTop: 2 },

  earningsRow: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  earningsCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    minWidth: 130,
    alignItems: 'center',
    ...Shadow.sm,
  },
  earningsPeriod: { ...Typography.caption, color: Colors.textSecondary },
  earningsAmount: { ...Typography.h4, color: Colors.textPrimary, marginVertical: 4 },
  earningsChange: { ...Typography.caption, fontWeight: '700' },

  section: { paddingHorizontal: Spacing.md, gap: Spacing.sm, marginBottom: Spacing.md },

  incomingCard: { padding: Spacing.md },
  incomingHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  customerName: { ...Typography.h5, color: Colors.textPrimary },
  bookingService: { ...Typography.body2, color: Colors.primary },
  bookingDetails: { ...Typography.caption, color: Colors.textSecondary, marginTop: 2 },
  bookingPrice: { ...Typography.h4, color: Colors.primary },
  noteBox: {
    backgroundColor: Colors.background,
    borderRadius: Radius.sm,
    padding: 10,
    marginTop: 8,
  },
  noteText: { ...Typography.body2, color: Colors.textSecondary, fontStyle: 'italic' },
  incomingActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: Spacing.md,
  },
  rejectBtn: {
    flex: 1,
    padding: 12,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.error,
    alignItems: 'center',
  },
  rejectBtnText: { ...Typography.label, color: Colors.error },
  acceptBtn: {
    flex: 2,
    padding: 12,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  acceptBtnText: { ...Typography.label, color: '#fff' },

  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    ...Shadow.sm,
  },
  timeBlock: {
    backgroundColor: Colors.accent,
    borderRadius: Radius.sm,
    padding: 8,
    alignItems: 'center',
  },
  scheduleTime: { ...Typography.label, color: Colors.primary, fontSize: 11 },
  scheduleInfo: { flex: 1 },
  scheduleName: { ...Typography.h5, color: Colors.textPrimary },
  scheduleService: { ...Typography.caption, color: Colors.textSecondary },

  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  quickAction: {
    width: '30%',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
    ...Shadow.sm,
  },
  quickActionEmoji: { fontSize: 28, marginBottom: 6 },
  quickActionLabel: { ...Typography.caption, color: Colors.textPrimary, textAlign: 'center', fontWeight: '600' },

  upsellCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    marginHorizontal: Spacing.md,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    ...Shadow.md,
  },
  upsellTitle: { ...Typography.h5, color: Colors.textInverse, marginBottom: 4 },
  upsellSub: { ...Typography.caption, color: 'rgba(255,255,255,0.85)', lineHeight: 18 },
  upsellArrow: { fontSize: 28, color: '#fff', opacity: 0.8 },
});
