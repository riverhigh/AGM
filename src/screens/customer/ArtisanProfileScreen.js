import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Modal, Alert,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../theme';
import { Avatar, Button, Badge, TrustBadge, Card, StatusChip } from '../../components/common';
import { useApp } from '../../context/AppContext';
import { bookingService } from '../../services/bookingService';

const ReviewCard = ({ review }) => (
  <View style={styles.reviewCard}>
    <View style={styles.reviewHeader}>
      <Avatar name={review.name} size={36} />
      <View style={{ flex: 1 }}>
        <Text style={styles.reviewName}>{review.name}</Text>
        <Text style={styles.reviewDate}>{review.date}</Text>
      </View>
      <Text style={styles.reviewRating}>{'⭐'.repeat(review.rating)}</Text>
    </View>
    <Text style={styles.reviewText}>{review.comment}</Text>
  </View>
);

const MOCK_REVIEWS = [
  { id: 1, name: 'Ngozi Okonkwo', rating: 5, date: '2 days ago', comment: 'Excellent work! Very professional and on time. Fixed all our wiring issues.' },
  { id: 2, name: 'Tunde Bakare', rating: 5, date: '1 week ago', comment: 'Highly recommended. Clean work, reasonable price. Will book again!' },
  { id: 3, name: 'Adaeze Williams', rating: 4, date: '2 weeks ago', comment: 'Good job overall. Came a bit late but the quality was great.' },
];

const TIME_SLOTS = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

export default function ArtisanProfileScreen({ route, navigation }) {
  const { artisan } = route.params;
  const { user } = useApp();
  const [showBooking, setShowBooking] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [bookingNote, setBookingNote] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  // Generate next 7 days
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      date: d.toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric' }),
      key: d.toISOString().split('T')[0],
    };
  });

  const handleBook = async () => {
    if (!selectedDate || !selectedTime) {
      Alert.alert('Select Date & Time', 'Please pick a date and time to continue.');
      return;
    }
    setBookingLoading(true);
    try {
      const payload = {
        artisan_id: artisan.id,
        scheduled_date: selectedDate, // Ideally format this to YYYY-MM-DD
        scheduled_time: selectedTime,
        job_note: bookingNote,
      };
      const response = await bookingService.createBooking(payload);
      setShowBooking(false);
      navigation.navigate('BookingConfirm', { booking: response.booking });
    } catch (e) {
      Alert.alert('Booking Failed', e.response?.data?.message || 'Error creating booking');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header */}
      <View style={styles.profileHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <View style={styles.profileInfo}>
          <Avatar name={artisan.name} size={72} />
          <View style={styles.profileDetails}>
            <View style={styles.nameRow}>
              <Text style={styles.artisanName}>{artisan.name || artisan.full_name}</Text>
              {artisan.is_verified && (
                <View style={styles.verified}>
                  <Text style={{ color: '#fff', fontSize: 10, fontWeight: '900' }}>✓</Text>
                </View>
              )}
            </View>
            <Text style={styles.artisanService}>{artisan.service_name || artisan.service}</Text>
            <TrustBadge level={artisan.trust_score || artisan.trustScore} />
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {[
            { label: 'Rating', value: `${artisan.rating}` },
            { label: 'Reviews', value: `${artisan.reviews_count || artisan.reviews || 0}` },
            { label: 'Jobs Done', value: `${artisan.completed_jobs || artisan.completedJobs || 0}` },
            { label: 'Response', value: artisan.response_time || artisan.responseTime },
          ].map(s => (
            <View key={s.label} style={styles.stat}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Availability */}
        <View style={styles.availRow}>
          <View style={[styles.availDot, { backgroundColor: (artisan.is_available || artisan.isAvailable) ? Colors.success : Colors.textMuted }]} />
          <Text style={styles.availText}>
            {(artisan.is_available || artisan.isAvailable) ? 'Available Now' : 'Currently Unavailable'}
          </Text>
          <Text style={styles.locationText}>📍 {artisan.location}</Text>
        </View>

        {/* About */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bioText}>{artisan.bio}</Text>
          <View style={styles.skillsRow}>
            {(artisan.skills || []).map(skill => (
              <Badge key={skill} label={skill} color={Colors.accent} textColor={Colors.primary} />
            ))}
          </View>
        </Card>

        {/* Services & Pricing */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Pricing</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Starting from</Text>
            <Text style={styles.priceValue}>{artisan.base_price || artisan.price}</Text>
          </View>
          <Text style={styles.priceNote}>* Final price depends on scope of work. Get a free quote on booking.</Text>
        </Card>

        {/* Reviews */}
        <View style={[styles.section, { paddingHorizontal: 0 }]}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: Spacing.md }]}>
            Reviews ({artisan.reviews})
          </Text>
          {MOCK_REVIEWS.map(r => <ReviewCard key={r.id} review={r} />)}
          <TouchableOpacity style={styles.seeAllReviews}>
            <Text style={styles.seeAllText}>See all {artisan.reviews} reviews →</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Book Button */}
      <View style={styles.bookBar}>
        <TouchableOpacity
          style={styles.chatBtn}
          onPress={() => navigation.navigate('Chat', { artisan })}
        >
          <Text style={styles.chatIcon}>💬</Text>
        </TouchableOpacity>
        <Button
          title={`Book ${artisan.name?.split(' ')[0] || artisan.full_name?.split(' ')[0] || ''}`}
          onPress={() => setShowBooking(true)}
          style={{ flex: 1 }}
        />
      </View>

      {/* Booking Modal */}
      <Modal visible={showBooking} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Book {artisan.name?.split(' ')[0] || artisan.full_name?.split(' ')[0] || ''}</Text>
            <TouchableOpacity onPress={() => setShowBooking(false)}>
              <Text style={styles.modalClose}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.pickLabel}>Pick a Date</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
              {days.map(d => (
                <TouchableOpacity
                  key={d.key}
                  onPress={() => setSelectedDate(d.date)}
                  style={[styles.dateCard, selectedDate === d.date && styles.dateCardActive]}
                >
                  <Text style={[styles.dateText, selectedDate === d.date && { color: '#fff' }]}>
                    {d.date}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.pickLabel}>Pick a Time</Text>
            <View style={styles.timeGrid}>
              {TIME_SLOTS.map(t => (
                <TouchableOpacity
                  key={t}
                  onPress={() => setSelectedTime(t)}
                  style={[styles.timeSlot, selectedTime === t && styles.timeSlotActive]}
                >
                  <Text style={[styles.timeText, selectedTime === t && { color: '#fff' }]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.pickLabel}>Describe the Job (Optional)</Text>
            <View style={styles.noteInput}>
              <Text style={styles.notePlaceholder}>
                e.g. "Need to fix 3 ceiling fans and install a new socket in the living room."
              </Text>
            </View>

            <View style={styles.bookSummary}>
              <Text style={styles.summaryTitle}>Booking Summary</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Artisan</Text>
                <Text style={styles.summaryValue}>{artisan.name || artisan.full_name}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Date</Text>
                <Text style={styles.summaryValue}>{selectedDate || '—'}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Time</Text>
                <Text style={styles.summaryValue}>{selectedTime || '—'}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Starting Price</Text>
                <Text style={[styles.summaryValue, { color: Colors.primary, fontWeight: '700' }]}>
                  {artisan.base_price || artisan.price}
                </Text>
              </View>
            </View>

            <Button
              title="Confirm Booking"
              onPress={handleBook}
              loading={bookingLoading}
              style={{ margin: Spacing.md }}
            />
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  profileHeader: {
    backgroundColor: Colors.primary,
    paddingTop: 48,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  backBtn: {
    position: 'absolute',
    top: 48, left: 16,
    zIndex: 10,
    width: 36, height: 36,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { color: '#fff', fontSize: 24, fontWeight: '300' },
  profileInfo: { flexDirection: 'row', alignItems: 'flex-start', gap: 16, marginBottom: Spacing.md, paddingTop: 16 },
  profileDetails: { flex: 1, gap: 5 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  artisanName: { ...Typography.h3, color: '#fff', flex: 1 },
  verified: {
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: Colors.secondary,
    alignItems: 'center', justifyContent: 'center',
  },
  artisanService: { ...Typography.body1, color: 'rgba(255,255,255,0.85)' },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { ...Typography.h5, color: '#fff' },
  statLabel: { ...Typography.caption, color: 'rgba(255,255,255,0.7)', marginTop: 2 },

  availRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    marginBottom: Spacing.sm,
  },
  availDot: { width: 10, height: 10, borderRadius: 5 },
  availText: { ...Typography.label, color: Colors.textPrimary, flex: 1 },
  locationText: { ...Typography.label, color: Colors.textSecondary },

  section: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    padding: Spacing.md,
  },
  sectionTitle: { ...Typography.h5, color: Colors.textPrimary, marginBottom: Spacing.sm },
  bioText: { ...Typography.body2, color: Colors.textSecondary, lineHeight: 22 },
  skillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: Spacing.md },

  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceLabel: { ...Typography.body2, color: Colors.textSecondary },
  priceValue: { ...Typography.h3, color: Colors.primary },
  priceNote: { ...Typography.caption, color: Colors.textMuted, marginTop: 6 },

  reviewCard: {
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  reviewName: { ...Typography.label, color: Colors.textPrimary },
  reviewDate: { ...Typography.caption, color: Colors.textMuted },
  reviewRating: { fontSize: 12 },
  reviewText: { ...Typography.body2, color: Colors.textSecondary, lineHeight: 20 },
  seeAllReviews: { padding: Spacing.md },
  seeAllText: { ...Typography.label, color: Colors.primary },

  bookBar: {
    flexDirection: 'row',
    padding: Spacing.md,
    paddingBottom: 32,
    backgroundColor: Colors.surface,
    gap: 12,
    ...Shadow.lg,
  },
  chatBtn: {
    width: 50, height: 50,
    backgroundColor: Colors.accent,
    borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  chatIcon: { fontSize: 22 },

  // Modal
  modalContainer: { flex: 1, backgroundColor: Colors.background },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    paddingTop: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: { ...Typography.h4, color: Colors.textPrimary },
  modalClose: { fontSize: 20, color: Colors.textSecondary, padding: 4 },
  pickLabel: { ...Typography.h5, color: Colors.textPrimary, margin: Spacing.md, marginBottom: 8 },
  dateScroll: { paddingHorizontal: Spacing.md, marginBottom: Spacing.sm },
  dateCard: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginRight: 8,
    backgroundColor: Colors.surface,
  },
  dateCardActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  dateText: { ...Typography.label, color: Colors.textPrimary },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.md,
    gap: 10,
    marginBottom: Spacing.md,
  },
  timeSlot: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  timeSlotActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  timeText: { ...Typography.label, color: Colors.textPrimary },
  noteInput: {
    marginHorizontal: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    minHeight: 80,
  },
  notePlaceholder: { ...Typography.body2, color: Colors.textMuted },
  bookSummary: {
    margin: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.accent,
    borderRadius: Radius.lg,
  },
  summaryTitle: { ...Typography.h5, color: Colors.primary, marginBottom: Spacing.sm },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary + '20',
  },
  summaryLabel: { ...Typography.body2, color: Colors.textSecondary },
  summaryValue: { ...Typography.body2, color: Colors.textPrimary },
});
