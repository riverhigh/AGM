import React, { useRef, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, Dimensions,
  TouchableOpacity, StatusBar, Animated,
} from 'react-native';
import { Colors, Typography, Spacing, Radius } from '../../theme';
import { Button } from '../../components/common';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    emoji: '🔧',
    title: 'Book Trusted\nProfessionals',
    subtitle: 'Find verified electricians, plumbers, cleaners, and 50+ more services right in your neighbourhood.',
    bg: Colors.primary,
  },
  {
    id: '2',
    emoji: '⭐',
    title: 'Real Reviews.\nReal Trust.',
    subtitle: 'Our Artisan Trust Score™ ensures you always hire the best. Only verified customers can leave reviews.',
    bg: '#7C3AED',
  },
  {
    id: '3',
    emoji: '📍',
    title: 'Track Every\nJob Live',
    subtitle: 'From Booked → On The Way → Completed. See exactly where your artisan is in real time.',
    bg: '#D97706',
  },
  {
    id: '4',
    emoji: '🇳🇬',
    title: 'Made for\nNigeria',
    subtitle: 'Pay with Paystack. Book in English, Pidgin, Hausa, Yoruba or Igbo. Built for Nigerian homes.',
    bg: '#1A6B3C',
  },
];

export default function OnboardingScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.replace('Auth');
    }
  };

  const handleSkip = () => navigation.replace('Auth');

  const renderSlide = ({ item }) => (
    <View style={[styles.slide, { backgroundColor: item.bg }]}>
      <View style={styles.slideContent}>
        <Text style={styles.emoji}>{item.emoji}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <Animated.FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderSlide}
        keyExtractor={i => i.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={e => {
          setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width));
        }}
      />

      <View style={styles.footer}>
        {/* Dots */}
        <View style={styles.dots}>
          {SLIDES.map((_, i) => {
            const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
            const dotWidth = scrollX.interpolate({
              inputRange, outputRange: [8, 24, 8], extrapolate: 'clamp',
            });
            const opacity = scrollX.interpolate({
              inputRange, outputRange: [0.4, 1, 0.4], extrapolate: 'clamp',
            });
            return (
              <Animated.View key={i} style={[styles.dot, { width: dotWidth, opacity }]} />
            );
          })}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          {currentIndex < SLIDES.length - 1
            ? (
              <>
                <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
                  <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
                <Button title="Next →" onPress={handleNext} fullWidth={false}
                  style={styles.nextBtn} />
              </>
            )
            : (
              <Button title="Get Started" onPress={handleNext} style={{ borderRadius: Radius.full }} />
            )
          }
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.primary },
  slide: {
    width,
    height,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideContent: {
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 160,
  },
  emoji: { fontSize: 100, marginBottom: 32 },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 42,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 17,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 26,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingBottom: 48,
    paddingTop: Spacing.lg,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 24,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  skipBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  skipText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16,
    fontWeight: '600',
  },
  nextBtn: {
    flex: 1,
    borderRadius: Radius.full,
  },
});
