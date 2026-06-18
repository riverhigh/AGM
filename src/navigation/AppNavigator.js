import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Colors, Typography } from '../theme';
import { useApp } from '../context/AppContext';

// Auth
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import AuthScreen from '../screens/auth/AuthScreen';

// Customer
import HomeScreen from '../screens/customer/HomeScreen';
import BookingsScreen from '../screens/customer/BookingsScreen';
import ArtisanProfileScreen from '../screens/customer/ArtisanProfileScreen';

// Artisan
import ArtisanDashboardScreen from '../screens/artisan/ArtisanDashboardScreen';

// Shared
import ProfileScreen from '../screens/shared/ProfileScreen';

// Placeholders
const PlaceholderScreen = ({ route }) => (
  <View style={ph.container}>
    <Text style={ph.emoji}>🚧</Text>
    <Text style={ph.title}>{route.name}</Text>
    <Text style={ph.sub}>Coming soon in the next sprint</Text>
  </View>
);
const ph = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8F9FA' },
  emoji: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#1A1A2E', marginBottom: 8 },
  sub: { fontSize: 15, color: '#6B7280' },
});

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ── Tab Icons ──────────────────────────────────────────────────────────────────
const TAB_ICONS = {
  Home: '🏠',
  Discover: '🔍',
  Bookings: '📋',
  Profile: '👤',
  Dashboard: '📊',
  Jobs: '🔧',
  Earnings: '💰',
};

const TabIcon = ({ name, focused }) => (
  <Text style={{ fontSize: focused ? 24 : 22, opacity: focused ? 1 : 0.6 }}>
    {TAB_ICONS[name] || '•'}
  </Text>
);

// ── Customer Tab Navigator ─────────────────────────────────────────────────────
function CustomerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 4,
          height: 62,
        },
        tabBarLabelStyle: { ...Typography.caption, fontWeight: '600', fontSize: 11 },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Discover" component={SearchStack} />
      <Tab.Screen name="Bookings" component={BookingsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// ── Artisan Tab Navigator ──────────────────────────────────────────────────────
function ArtisanTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 4,
          height: 62,
        },
        tabBarLabelStyle: { ...Typography.caption, fontWeight: '600', fontSize: 11 },
      })}
    >
      <Tab.Screen name="Dashboard" component={ArtisanDashboardScreen} />
      <Tab.Screen name="Jobs" component={ArtisanJobsStack} />
      <Tab.Screen name="Earnings" component={PlaceholderScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// ── Sub-stacks ─────────────────────────────────────────────────────────────────
function SearchStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SearchMain" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}

function ArtisanJobsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="JobsList" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}

// ── Main Stack ─────────────────────────────────────────────────────────────────
function MainStack({ userType }) {
  const Tabs = userType === 'artisan' ? ArtisanTabs : CustomerTabs;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={Tabs} />

      {/* Customer screens */}
      <Stack.Screen
        name="ArtisanProfile"
        component={ArtisanProfileScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="BookingConfirm"
        component={PlaceholderScreen}
        options={{ animation: 'slide_from_bottom' }}
      />
      <Stack.Screen name="BookingDetail" component={PlaceholderScreen} />
      <Stack.Screen name="Chat" component={PlaceholderScreen} />
      <Stack.Screen name="Search" component={PlaceholderScreen} />
      <Stack.Screen name="Categories" component={PlaceholderScreen} />
      <Stack.Screen name="CategoryDetail" component={PlaceholderScreen} />
      <Stack.Screen name="AIAssistant" component={PlaceholderScreen} />
      <Stack.Screen name="SOS" component={PlaceholderScreen} />
      <Stack.Screen name="Notifications" component={PlaceholderScreen} />

      {/* Shared */}
      <Stack.Screen name="EditProfile" component={PlaceholderScreen} />
      <Stack.Screen name="Wallet" component={PlaceholderScreen} />
      <Stack.Screen name="Subscription" component={PlaceholderScreen} />

      {/* Artisan */}
      <Stack.Screen name="ArtisanProfileEdit" component={PlaceholderScreen} />
      <Stack.Screen name="Customers" component={PlaceholderScreen} />
      <Stack.Screen name="Analytics" component={PlaceholderScreen} />
      <Stack.Screen name="Reviews" component={PlaceholderScreen} />
      <Stack.Screen name="Academy" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}

// ── Root Navigator ─────────────────────────────────────────────────────────────
export default function AppNavigator() {
  const { user, userType, isLoading } = useApp();

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.primary }}>
        <Text style={{ fontSize: 48, marginBottom: 16 }}>🛠️</Text>
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800' }}>All Good Market</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? (
        <MainStack userType={userType} />
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Auth" component={AuthScreen} options={{ animation: 'slide_from_bottom' }} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}
