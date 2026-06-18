import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../theme';
import { Button, Input, Card } from '../../components/common';
import { useApp } from '../../context/AppContext';
import { authService } from '../../services/authService';
import Toast from 'react-native-toast-message';

const UserTypeCard = ({ type, emoji, title, subtitle, selected, onSelect }) => (
  <TouchableOpacity
    onPress={() => onSelect(type)}
    style={[
      styles.typeCard,
      selected && styles.typeCardSelected,
    ]}
    activeOpacity={0.85}
  >
    <Text style={styles.typeEmoji}>{emoji}</Text>
    <Text style={[styles.typeTitle, selected && { color: Colors.primary }]}>{title}</Text>
    <Text style={styles.typeSubtitle}>{subtitle}</Text>
    {selected && (
      <View style={styles.typeCheck}>
        <Text style={{ color: '#fff', fontSize: 12 }}>✓</Text>
      </View>
    )}
  </TouchableOpacity>
);

export default function AuthScreen({ navigation }) {
  const { login } = useApp();
  const [tab, setTab] = useState('login'); // 'login' | 'register'
  const [userType, setUserType] = useState('customer');
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    state: 'Abuja (FCT)',
  });

  const handleLogin = async () => {
    if (!form.phone || !form.password) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'Please fill in all fields' });
      return;
    }
    setLoading(true);
    try {
      const res = await authService.login(form.phone, form.password, userType);
      await login(res.user, res.token, res.user.user_type);
    } catch (e) {
      Toast.show({ type: 'error', text1: 'Login Failed', text2: e.response?.data?.message || 'Invalid credentials' });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!form.fullName || !form.phone || !form.password) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'Please fill in all required fields' });
      return;
    }
    if (form.password !== form.confirmPassword) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'Passwords do not match' });
      return;
    }
    setLoading(true);
    try {
      const userData = {
        full_name: form.fullName,
        phone: form.phone,
        email: form.email,
        password: form.password,
        user_type: userType,
        state: form.state,
      };
      const res = await authService.register(userData);
      await login(res.user, res.token, res.user.user_type);
    } catch (e) {
      const errMsg = e.response?.data?.errors?.[0]?.msg || e.response?.data?.message || 'Error creating account';
      Toast.show({ type: 'error', text1: 'Registration Failed', text2: errMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>🛠️ All Good Market</Text>
          <Text style={styles.tagline}>Book Trusted Professionals Near You</Text>
        </View>

        {/* User Type */}
        <Text style={styles.sectionLabel}>I am a…</Text>
        <View style={styles.typeRow}>
          <UserTypeCard
            type="customer"
            emoji="🏠"
            title="Customer"
            subtitle="Book services"
            selected={userType === 'customer'}
            onSelect={setUserType}
          />
          <UserTypeCard
            type="artisan"
            emoji="🔧"
            title="Artisan"
            subtitle="Offer services"
            selected={userType === 'artisan'}
            onSelect={setUserType}
          />
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {['login', 'register'].map(t => (
            <TouchableOpacity
              key={t}
              onPress={() => setTab(t)}
              style={[styles.tab, tab === t && styles.tabActive]}
            >
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                {t === 'login' ? 'Sign In' : 'Create Account'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Form */}
        <Card style={styles.formCard}>
          {tab === 'register' && (
            <Input
              label="Full Name"
              placeholder="e.g. Chukwuemeka Obi"
              value={form.fullName}
              onChangeText={v => setForm({ ...form, fullName: v })}
            />
          )}
          <Input
            label="Phone Number"
            placeholder="0801 234 5678"
            value={form.phone}
            onChangeText={v => setForm({ ...form, phone: v })}
            keyboardType="phone-pad"
          />
          {tab === 'register' && (
            <Input
              label="Email Address"
              placeholder="you@example.com"
              value={form.email}
              onChangeText={v => setForm({ ...form, email: v })}
              keyboardType="email-address"
            />
          )}
          <Input
            label="Password"
            placeholder="Enter password"
            value={form.password}
            onChangeText={v => setForm({ ...form, password: v })}
            secureTextEntry
          />
          {tab === 'register' && (
            <Input
              label="Confirm Password"
              placeholder="Repeat password"
              value={form.confirmPassword}
              onChangeText={v => setForm({ ...form, confirmPassword: v })}
              secureTextEntry
            />
          )}

          {tab === 'login' && (
            <TouchableOpacity style={styles.forgotBtn}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          )}

          <Button
            title={tab === 'login' ? 'Sign In' : 'Create Account'}
            onPress={tab === 'login' ? handleLogin : handleRegister}
            loading={loading}
            style={{ marginTop: Spacing.sm }}
          />
        </Card>

        {/* Social */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>
        <View style={styles.socialRow}>
          {['📱 OTP', '🔵 Facebook', '🔴 Google'].map(label => (
            <TouchableOpacity key={label} style={styles.socialBtn}>
              <Text style={styles.socialBtnText}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.terms}>
          By continuing, you agree to All Good Market's{' '}
          <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
          <Text style={styles.termsLink}>Privacy Policy</Text>.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: Spacing.xl, marginTop: Spacing.lg },
  logo: { fontSize: 28, fontWeight: '900', color: Colors.primary, letterSpacing: -0.5 },
  tagline: { ...Typography.body2, color: Colors.textSecondary, marginTop: 4 },

  sectionLabel: {
    ...Typography.label,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  typeRow: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.lg },
  typeCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    ...Shadow.sm,
  },
  typeCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.accent,
  },
  typeEmoji: { fontSize: 32, marginBottom: 8 },
  typeTitle: { ...Typography.h5, color: Colors.textPrimary, marginBottom: 2 },
  typeSubtitle: { ...Typography.caption, color: Colors.textSecondary },
  typeCheck: {
    position: 'absolute',
    top: 10, right: 10,
    width: 20, height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.divider,
    borderRadius: Radius.md,
    padding: 4,
    marginBottom: Spacing.lg,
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

  formCard: { padding: Spacing.lg, marginBottom: Spacing.lg },
  forgotBtn: { alignSelf: 'flex-end', marginBottom: Spacing.sm },
  forgotText: { ...Typography.label, color: Colors.primary },

  dividerRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: Spacing.md,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  dividerText: { ...Typography.caption, color: Colors.textSecondary },

  socialRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.lg },
  socialBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  socialBtnText: { ...Typography.caption, color: Colors.textPrimary, fontWeight: '600' },

  terms: { ...Typography.caption, color: Colors.textSecondary, textAlign: 'center' },
  termsLink: { color: Colors.primary, fontWeight: '600' },
});
