import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { validateEmail, validatePassword } from '../utils/validation';
import theme from '../theme';

interface LoginScreenProps {
  onLogin?: (email: string, password: string) => Promise<void> | void;
  onNavigateToRegister?: () => void;
  onForgotPassword?: () => void;
}

/**
 * MindfulMe — Login Screen
 * Responsive, calming login form with email, password,
 * show/hide password toggle, and navigation to Register.
 */
export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLogin,
  onNavigateToRegister,
  onForgotPassword,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  const [focusedField, setFocusedField] = useState<'email' | 'password' | null>(
    null
  );

  const handleLogin = async () => {
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError });
      return;
    }

    setErrors({});
    setAuthError(null);
    setIsSubmitting(true);
    try {
      await onLogin?.(email.trim(), password);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to sign in. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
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
              <Text style={styles.badgeText}>WELCOME BACK</Text>
            </View>
            <Text style={styles.title}>Sign in to MindfulMe</Text>
            <Text style={styles.subtitle}>
              Take a deep breath and continue your digital detox journey.
            </Text>
          </View>

          {/* Form Card */}
          <View style={styles.card}>
            {!!authError && (
              <View style={styles.errorBanner}>
                <Text style={styles.errorBannerText}>{authError}</Text>
              </View>
            )}
            {/* Email Field */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={[
                  styles.input,
                  focusedField === 'email' && styles.inputFocused,
                  !!errors.email && styles.inputError,
                ]}
                placeholder="you@example.com"
                placeholderTextColor={theme.colors.text.muted}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="emailAddress"
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
              />
              {!!errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}
            </View>

            {/* Password Field with Show/Hide Toggle */}
            <View style={styles.fieldGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Password</Text>
                {onForgotPassword && (
                  <TouchableOpacity onPress={onForgotPassword} hitSlop={8}>
                    <Text style={styles.forgotText}>Forgot password?</Text>
                  </TouchableOpacity>
                )}
              </View>

              <View
                style={[
                  styles.passwordContainer,
                  focusedField === 'password' && styles.inputFocused,
                  !!errors.password && styles.inputError,
                ]}
              >
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter your password"
                  placeholderTextColor={theme.colors.text.muted}
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: undefined }));
                    }
                  }}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  textContentType="password"
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                />
                <TouchableOpacity
                  style={styles.toggleButton}
                  onPress={() => setShowPassword((prev) => !prev)}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  <Text style={styles.toggleText}>
                    {showPassword ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              </View>
              {!!errors.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginButton, isSubmitting && styles.buttonDisabled]}
              activeOpacity={0.85}
              onPress={handleLogin}
              disabled={isSubmitting}
            >
              <Text style={styles.loginButtonText}>
                {isSubmitting ? 'Signing in...' : 'Login'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer Link to Register */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={onNavigateToRegister} hitSlop={8}>
              <Text style={styles.registerLink}>Register</Text>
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
    backgroundColor: theme.colors.secondaryLight,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.xxs + 2,
    paddingHorizontal: theme.spacing.sm,
    alignSelf: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  badgeText: {
    ...theme.typography.caption,
    color: theme.colors.secondaryDark,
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
  fieldGroup: {
    marginBottom: theme.spacing.md,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  label: {
    ...theme.typography.bodySecondary,
    color: theme.colors.text.primary,
    fontWeight: theme.fontWeights.medium,
    marginBottom: theme.spacing.xs,
  },
  forgotText: {
    ...theme.typography.caption,
    color: theme.colors.secondary,
    fontWeight: theme.fontWeights.semibold,
  },
  input: {
    ...theme.styles.input,
  },
  inputFocused: {
    borderColor: theme.colors.border.focus,
    backgroundColor: theme.colors.white,
  },
  inputError: {
    borderColor: theme.colors.status.error,
  },
  errorText: {
    ...theme.typography.caption,
    color: theme.colors.status.error,
    marginTop: theme.spacing.xxs,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    ...theme.typography.body,
  },
  toggleButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  toggleText: {
    ...theme.typography.caption,
    color: theme.colors.primary,
    fontWeight: theme.fontWeights.semibold,
  },
  loginButton: {
    ...theme.styles.buttonPrimary,
    marginTop: theme.spacing.sm,
    paddingVertical: theme.spacing.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  errorBanner: {
    backgroundColor: theme.colors.status.errorBg,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.status.error,
  },
  errorBannerText: {
    ...theme.typography.bodySecondary,
    color: theme.colors.status.error,
    fontWeight: theme.fontWeights.medium,
  },
  loginButtonText: {
    ...theme.styles.buttonPrimaryText,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    ...theme.typography.bodySecondary,
  },
  registerLink: {
    ...theme.typography.bodySecondary,
    color: theme.colors.primary,
    fontWeight: theme.fontWeights.semibold,
  },
});

export default LoginScreen;
