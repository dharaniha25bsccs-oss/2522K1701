import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppButton, AppInput } from '../components';
import theme from '../theme';

interface RegistrationScreenProps {
  onRegister?: (data: {
    name: string;
    email: string;
    password: string;
  }) => void;
  onNavigateToLogin?: () => void;
}

/**
 * MindfulMe — Registration Screen
 * Uses reusable AppInput and AppButton components for a clean,
 * responsive sign-up experience.
 */
export const RegistrationScreen: React.FC<RegistrationScreenProps> = ({
  onRegister,
  onNavigateToLogin,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError(null);
    onRegister?.({ name: name.trim(), email: email.trim(), password });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>GET STARTED</Text>
            </View>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Begin your journey to a calmer, more intentional digital life.
            </Text>
          </View>

          {/* Registration Form Card */}
          <View style={styles.card}>
            <AppInput
              label="Full Name"
              placeholder="Alex Rivera"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              textContentType="name"
            />

            <AppInput
              label="Email Address"
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="emailAddress"
            />

            <AppInput
              label="Password"
              placeholder="Create a password"
              value={password}
              onChangeText={setPassword}
              isPassword
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="newPassword"
            />

            <AppInput
              label="Confirm Password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              isPassword
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="newPassword"
              error={error ?? undefined}
            />

            <AppButton
              title="Register"
              variant="primary"
              onPress={handleRegister}
              style={styles.registerButton}
            />
          </View>

          {/* Footer Link to Login */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={onNavigateToLogin} hitSlop={8}>
              <Text style={styles.loginLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.screenPadding,
    paddingVertical: theme.spacing.xl,
  },
  header: {
    marginBottom: theme.spacing.lg,
  },
  badge: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.xxs + 2,
    paddingHorizontal: theme.spacing.sm,
    alignSelf: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  badgeText: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    letterSpacing: 1,
    fontWeight: theme.fontWeights.semibold,
  },
  title: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
  },
  card: {
    ...theme.styles.cardElevated,
    marginBottom: theme.spacing.lg,
  },
  registerButton: {
    marginTop: theme.spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    ...theme.typography.bodySecondary,
  },
  loginLink: {
    ...theme.typography.bodySecondary,
    color: theme.colors.primary,
    fontWeight: theme.fontWeights.semibold,
  },
});

export default RegistrationScreen;
