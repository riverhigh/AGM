import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../theme';
import { Avatar, Card, StatusChip, EmptyState, Button } from '../../components/common';
import { useApp } from '../../context/AppContext';
import { BOOKING_STATUSES } from '../../utils/data';
import { bookingService } from '../../services/bookingService';

const STATUS_STEPS = ['booked', 'accepted', 'on_the_way', 'working', 'completed'];

const ProgressTracker = ({ currentStatus }) => {
  const currentIndex = STATUS_STEPS.indexOf(currentStatus);
  return (
    <View style={styles.tracker}>
      {BOOKING_STATUSES.slice(0, 5).map((step, i) => {
        const done = i <= currentIndex;
        const active = i === currentIndex;
        return (
          <View key={step.key} style={styles.trackerStep}>
            <View style={[styles.stepCircle, done && styles.stepCircleDone, active && styles.stepCircleActive]}>
              <Text style={[styles.stepIcon, done && { color: '#fff' }]}>
                {done ? '✓' : String(i + 1)}
              </Text>
            </View>
            <Text style={[styles.stepLabel, done && { color: Colors.primary }]} numberOfLines={1}>
              {step.label}
            </Text>
            {i < BOOKING_STATUSES.length - 2 && (
              <View style={[styles.stepLine, done && i < currentIndex && styles.stepLineDone]} />
            )}
          </View>
        );
      })}
    </View>
  );
};

const BookingCard = ({ booking, onPress }) => (
  <TouchableOpacity onPress={onPress} style={[styles.bookingCard, Shadow.sm]} activeOpacity={0.92}>
    <View style={styles.bookingTop}>
      <Avatar name={booking.artisan.name} size={44} />
      <View style={styles.bookingInfo}>
        <Text style={styles.artisanName}>{booking.artisan_name || booking.customer_name}</Text>
        <Text style={styles.serviceText}>{booking.artisan_service || booking.customer_phone}</Text>
        <Text style={styles.dateText}>📅 {booking.date} at {booking.time}</Text>
      </View>
      <StatusChip status={booking.status} />
    </View>

    {booking.status !== 'completed' && booking.status !== 'cancelled' && (
      <ProgressTracker currentStatus={booking.status} />
    )}

    <View style={styles.bookingActions}>
      <TouchableOpacity style={styles.actionBtn}>
        <Text style={styles.actionBtnText}>💬 Chat</Text>
      </TouchableOpacity>
      {booking.status === 'completed' && (
        <TouchableOpacity style={[styles.actionBtn, styles.reviewBtn]}>
          <Text style={[styles.actionBtnText, { color: Colors.secondary }]}>⭐ Leave Review</Text>
        </TouchableOpacity>
      )}
      {(booking.status === 'booked') && (
        <TouchableOpacity style={[styles.actionBtn, styles.cancelBtn]}>
          <Text style={[styles.actionBtnText, { color: Colors.error }]}>✕ Cancel</Text>
        </TouchableOpacity>
      )}
    </View>
  </TouchableOpacity>
);

// Add some mock bookings for demo
const DEMO_BOOKINGS = [
  {
    id: 'demo1',
    artisan: {
      id: 'a1',
      name: 'Chukwuemeka Obi',
      service: 'Electrician',
      trustScore: 'gold',
      isVerified: true,
    },
    date: 'Tomorrow, Fri Jun 20',
    time: '10:00 AM',
    status: 'accepted',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'demo2',
    artisan: {
      id: 'a2',
      name: 'Fatima Aliyu',
      service: 'Hair Stylist',
      trustScore: 'platinum',
      isVerified: true,
    },
    date: 'Sat Jun 21',
    time: '2:00 PM',
    status: 'booked',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'demo3',
    artisan: {
      id: 'a3',
      name: 'Biodun Adeyemi',
      service: 'Photographer',
      trustScore: 'gold',
      isVerified: true,
    },
    date: 'Mon Jun 16',
    time: '9:00 AM',
    status: 'completed',
    createdAt: new Date().toISOString(),
  },
];

export default function BookingsScreen({ navigation }) {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState('active');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    try {
      const data = await bookingService.getMyBookings();
      setBookings(data);
    } catch (e) {
      console.log('Error fetching bookings', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadBookings();
    }, [loadBookings])
  );

  const activeBookings = bookings.filter(b => !['completed', 'cancelled'].includes(b.status));
  const pastBookings = bookings.filter(b => ['completed', 'cancelled'].includes(b.status));

  const displayedBookings = activeTab === 'active' ? activeBookings : pastBookings;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
      </View>

      <View style={styles.tabs}>
        {[
          { key: 'active', label: `Active (${activeBookings.length})` },
          { key: 'past', label: `Past (${pastBookings.length})` },
        ].map(t => (
          <TouchableOpacity
            key={t.key}
            onPress={() => setActiveTab(t.key)}
            style={[styles.tab, activeTab === t.key && styles.tabActive]}
          >
            <Text style={[styles.tabText, activeTab === t.key && styles.tabTextActive]}>
              {t.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={displayedBookings}
        keyExtractor={b => b.id}
        renderItem={({ item }) => (
          <BookingCard
            booking={{...item, artisan: { name: item.artisan_name || item.customer_name, service: item.artisan_service || item.customer_phone }}}
            onPress={() => navigation.navigate('BookingDetail', { booking: item })}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            emoji="📋"
            title={activeTab === 'active' ? 'No active bookings' : 'No past bookings'}
            subtitle={activeTab === 'active'
              ? 'Book a professional from the home screen to get started.'
              : 'Your completed bookings will appear here.'}
            action={activeTab === 'active' ? () => navigation.navigate('Home') : undefined}
            actionLabel="Browse Professionals"
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    padding: Spacing.md,
    paddingTop: 52,
    backgroundColor: Colors.background,
  },
  title: { ...Typography.h2, color: Colors.textPrimary },

  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.divider,
    marginHorizontal: Spacing.md,
    borderRadius: Radius.md,
    padding: 4,
    marginBottom: Spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: Radius.sm,
  },
  tabActive: { backgroundColor: Colors.surface, ...Shadow.sm },
  tabText: { ...Typography.label, color: Colors.textSecondary },
  tabTextActive: { color: Colors.primary, fontWeight: '700' },

  list: { padding: Spacing.md, paddingTop: 0, gap: Spacing.md },

  bookingCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  bookingTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  bookingInfo: { flex: 1, gap: 3 },
  artisanName: { ...Typography.h5, color: Colors.textPrimary },
  serviceText: { ...Typography.body2, color: Colors.textSecondary },
  dateText: { ...Typography.caption, color: Colors.textSecondary },

  tracker: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    paddingTop: Spacing.md,
    position: 'relative',
  },
  trackerStep: {
    flex: 1,
    alignItems: 'center',
    position: 'relative',
  },
  stepCircle: {
    width: 24, height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  stepCircleDone: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  stepCircleActive: {
    borderColor: Colors.primary,
    borderWidth: 2.5,
  },
  stepIcon: { fontSize: 10, color: Colors.textMuted, fontWeight: '700' },
  stepLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    fontSize: 9,
  },
  stepLine: {
    position: 'absolute',
    top: 12,
    left: '60%',
    right: '-60%',
    height: 2,
    backgroundColor: Colors.border,
    zIndex: -1,
  },
  stepLineDone: { backgroundColor: Colors.primary },

  bookingActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    paddingTop: Spacing.sm,
  },
  actionBtn: {
    flex: 1,
    padding: 9,
    borderRadius: Radius.md,
    backgroundColor: Colors.background,
    alignItems: 'center',
  },
  reviewBtn: { backgroundColor: Colors.secondary + '20' },
  cancelBtn: { backgroundColor: Colors.error + '10' },
  actionBtnText: { ...Typography.label, color: Colors.textPrimary },
});
