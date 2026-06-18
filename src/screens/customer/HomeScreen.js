import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  FlatList, StatusBar, TextInput,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../theme';
import { Avatar, Badge, Card, SectionHeader, TrustBadge } from '../../components/common';
import { useApp } from '../../context/AppContext';
import { SERVICE_CATEGORIES } from '../../utils/data';
import { artisanService } from '../../services/artisanService';

const CategoryChip = ({ item, selected, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.chip, selected && styles.chipActive]}
  >
    <Text style={styles.chipText}>{item.name}</Text>
  </TouchableOpacity>
);

const ArtisanCard = ({ artisan, onPress }) => (
  <TouchableOpacity onPress={onPress} style={[styles.artisanCard, Shadow.sm]} activeOpacity={0.92}>
    <View style={styles.artisanHeader}>
      <Avatar name={artisan.name} size={52} />
      <View style={styles.artisanInfo}>
        <View style={styles.artisanNameRow}>
          <Text style={styles.artisanName} numberOfLines={1}>{artisan.name}</Text>
          {artisan.isVerified && <Text style={styles.verifiedBadge}>✓</Text>}
        </View>
        <Text style={styles.artisanService}>{artisan.service}</Text>
        <TrustBadge level={artisan.trustScore} />
      </View>
      <View style={styles.artisanRight}>
        <Text style={styles.price}>{artisan.price}</Text>
        <View style={styles.availDot(artisan.isAvailable)} />
      </View>
    </View>

    <View style={styles.artisanMeta}>
      <Text style={styles.metaText}>⭐ {artisan.rating} ({artisan.reviews})</Text>
      <Text style={styles.metaText}>📍 {artisan.distance}</Text>
      <Text style={styles.metaText}>⏱ {artisan.responseTime}</Text>
    </View>
  </TouchableOpacity>
);

const CategoryGrid = ({ onSelectCategory }) => (
  <View style={styles.categoryGrid}>
    {SERVICE_CATEGORIES.map(cat => (
      <TouchableOpacity
        key={cat.id}
        style={[styles.catCard, { borderTopColor: cat.color }]}
        onPress={() => onSelectCategory(cat)}
        activeOpacity={0.85}
      >
        <Text style={styles.catIcon}>
          {cat.id === 'home' ? '🏠' : cat.id === 'personal' ? '💄' :
           cat.id === 'education' ? '📚' : cat.id === 'automotive' ? '🚗' :
           cat.id === 'events' ? '🎉' : '💻'}
        </Text>
        <Text style={styles.catName}>{cat.name}</Text>
        <Text style={styles.catCount}>{cat.services.length} services</Text>
      </TouchableOpacity>
    ))}
  </View>
);

export default function HomeScreen({ navigation }) {
  const { user } = useApp();
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArtisans();
  }, [selectedFilter]);

  const loadArtisans = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedFilter !== 'All') {
        params.category = selectedFilter.toLowerCase();
      }
      const data = await artisanService.getArtisans(params);
      setArtisans(data);
    } catch (e) {
      console.log('Error fetching artisans', e);
    } finally {
      setLoading(false);
    }
  };

  const filters = ['All', 'Home', 'Personal', 'Events', 'Automotive', 'Digital'];

  const firstName = user?.full_name?.split(' ')[0] || 'there';

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[1]}
    >
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good day, {firstName}! 👋</Text>
          <Text style={styles.subGreeting}>What do you need help with today?</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.notifBtn}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Text style={styles.notifIcon}>🔔</Text>
            <View style={styles.notifDot} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Avatar name={user?.full_name} size={42} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar - sticky */}
      <View style={styles.searchWrapper}>
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('Search')}
          activeOpacity={0.9}
        >
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>Search electricians, plumbers…</Text>
        </TouchableOpacity>

        {/* SOS Button */}
        <TouchableOpacity
          style={styles.sosBtn}
          onPress={() => navigation.navigate('SOS')}
        >
          <Text style={styles.sosText}>🚨 SOS</Text>
        </TouchableOpacity>
      </View>

      {/* Promo Banner */}
      <TouchableOpacity style={styles.banner}>
        <View>
          <Text style={styles.bannerTitle}>New to All Good Market?</Text>
          <Text style={styles.bannerSub}>Get 20% off your first booking!</Text>
        </View>
        <Text style={styles.bannerEmoji}>🎁</Text>
      </TouchableOpacity>

      {/* Categories */}
      <SectionHeader
        title="Browse Services"
        actionLabel="All categories"
        onAction={() => navigation.navigate('Categories')}
      />
      <CategoryGrid onSelectCategory={cat => navigation.navigate('CategoryDetail', { category: cat })} />

      {/* Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {filters.map(f => (
          <CategoryChip
            key={f}
            item={{ name: f }}
            selected={selectedFilter === f}
            onPress={() => setSelectedFilter(f)}
          />
        ))}
      </ScrollView>

      {/* Artisans */}
      <SectionHeader
        title="Top Professionals Near You"
        actionLabel="See all"
        onAction={() => navigation.navigate('Search')}
      />
      <View style={styles.artisanList}>
        {loading ? (
          <Text style={{ textAlign: 'center', padding: 20 }}>Loading artisans...</Text>
        ) : (
          artisans.map(artisan => (
            <ArtisanCard
              key={artisan.id}
              artisan={artisan}
              onPress={() => navigation.navigate('ArtisanProfile', { artisan })}
            />
          ))
        )}
      </View>

      {/* AI Assistant Teaser */}
      <TouchableOpacity
        style={styles.aiCard}
        onPress={() => navigation.navigate('AIAssistant')}
      >
        <Text style={styles.aiEmoji}>🤖</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.aiTitle}>AI Service Assistant</Text>
          <Text style={styles.aiSub}>Describe your problem and we'll match you with the right expert</Text>
        </View>
        <Text style={styles.aiArrow}>›</Text>
      </TouchableOpacity>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: Spacing.md,
    paddingTop: 52,
    backgroundColor: Colors.background,
  },
  greeting: { ...Typography.h3, color: Colors.textPrimary },
  subGreeting: { ...Typography.body2, color: Colors.textSecondary, marginTop: 2 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  notifBtn: { position: 'relative' },
  notifIcon: { fontSize: 24 },
  notifDot: {
    position: 'absolute', top: 0, right: 0,
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: Colors.error,
  },

  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.background,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.surface,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    ...Shadow.sm,
  },
  searchIcon: { fontSize: 18 },
  searchPlaceholder: { ...Typography.body2, color: Colors.textMuted },
  sosBtn: {
    backgroundColor: Colors.sos,
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    ...Shadow.sm,
  },
  sosText: { color: '#fff', fontWeight: '800', fontSize: 13 },

  banner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    ...Shadow.sm,
  },
  bannerTitle: { ...Typography.h5, color: Colors.textInverse },
  bannerSub: { ...Typography.body2, color: 'rgba(255,255,255,0.9)', marginTop: 2 },
  bannerEmoji: { fontSize: 40 },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  catCard: {
    width: '30%',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
    borderTopWidth: 3,
    ...Shadow.sm,
  },
  catIcon: { fontSize: 28, marginBottom: 6 },
  catName: { ...Typography.caption, color: Colors.textPrimary, fontWeight: '700', textAlign: 'center' },
  catCount: { ...Typography.caption, color: Colors.textSecondary, marginTop: 2 },

  filters: {
    paddingHorizontal: Spacing.md,
    gap: 8,
    paddingBottom: Spacing.md,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: { ...Typography.label, color: Colors.textPrimary },

  artisanList: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  artisanCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  artisanHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  artisanInfo: { flex: 1, gap: 3 },
  artisanNameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  artisanName: { ...Typography.h5, color: Colors.textPrimary, flex: 1 },
  verifiedBadge: {
    backgroundColor: Colors.primary,
    color: '#fff',
    borderRadius: 10,
    width: 18, height: 18,
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '900',
    lineHeight: 18,
    overflow: 'hidden',
  },
  artisanService: { ...Typography.body2, color: Colors.textSecondary },
  artisanRight: { alignItems: 'flex-end', gap: 6 },
  price: { ...Typography.h5, color: Colors.primary },
  availDot: (available) => ({
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: available ? Colors.success : Colors.textMuted,
  }),
  artisanMeta: {
    flexDirection: 'row',
    gap: 12,
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  metaText: { ...Typography.caption, color: Colors.textSecondary },

  aiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginHorizontal: Spacing.md,
    backgroundColor: Colors.primaryDark,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    ...Shadow.md,
  },
  aiEmoji: { fontSize: 36 },
  aiTitle: { ...Typography.h5, color: '#fff' },
  aiSub: { ...Typography.caption, color: 'rgba(255,255,255,0.75)', marginTop: 2, lineHeight: 17 },
  aiArrow: { fontSize: 28, color: '#fff', opacity: 0.7 },
});
