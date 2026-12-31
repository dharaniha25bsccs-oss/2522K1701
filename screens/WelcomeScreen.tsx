import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import theme from '../theme';

interface WelcomeScreenProps {
  onLoginPress?: () => void;
  onRegisterPress?: () => void;
}

/**
 * MindfulMe — Welcome Screen
 * Introduces the app with a calming digital-detox illustration,
 * brand name, tagline, and Login / Register actions.
 */
export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onLoginPress,
  onRegisterPress,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top Brand Header */}
        <View style={styles.header}>
          <View style={styles.brandBadge}>
            <Text style={styles.brandBadgeText}>DIGITAL DETOX</Text>
          </View>
          <Text style={styles.appName}>MindfulMe</Text>
          <Text style={styles.tagline}>Disconnect to Reconnect</Text>
        </View>

        {/* Calming Digital Detox Illustration */}
        <View style={styles.illustrationWrapper}>
          <View style={styles.outerAura}>
            <View style={styles.middleAura}>
              <View style={styles.innerCircle}>
                {/* Serene Sun / Moon */}
                <View style={styles.sun} />

                {/* Rolling Hills */}
                <View style={styles.hillBack} />
                <View style={styles.hillFront} />

                {/* Floating Calm Leaf / Sprout */}
                <View style={styles.leafLeft} />
                <View style={styles.leafRight} />
              </View>
            </View>
          </View>

          {/* Subtle Floating Status Pill */}
          <View style={styles.detoxPill}>
            <View style={styles.detoxDot} />
            <Text style={styles.detoxPillText}>Breathe. Unplug. Be present.</Text>
          </View>
        </View>

        {/* Bottom Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.loginButton}
            activeOpacity={0.85}
            onPress={onLoginPress}
          >
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.registerButton}
            activeOpacity={0.85}
            onPress={onRegisterPress}
          >
            <Text style={styles.registerButtonText}>Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.screenPadding,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: theme.spacing.md,
  },
  brandBadge: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.xxs + 2,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  brandBadgeText: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    letterSpacing: 1.2,
    fontWeight: theme.fontWeights.semibold,
  },
  appName: {
    ...theme.typography.display,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  tagline: {
    ...theme.typography.h3,
    color: theme.colors.secondary,
    fontWeight: theme.fontWeights.medium,
  },

  // Illustration Styles
  illustrationWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: theme.spacing.lg,
  },
  outerAura: {
    width: 240,
    height: 240,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middleAura: {
    width: 196,
    height: 196,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: 156,
    height: 156,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.white,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.card.border,
    ...theme.shadows.md,
  },
  sun: {
    position: 'absolute',
    top: 26,
    right: 32,
    width: 34,
    height: 34,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.secondaryLight,
    borderWidth: 2,
    borderColor: theme.colors.secondary,
  },
  hillBack: {
    position: 'absolute',
    bottom: -24,
    left: -20,
    width: 140,
    height: 90,
    borderRadius: 70,
    backgroundColor: theme.colors.secondary,
    opacity: 0.35,
  },
  hillFront: {
    position: 'absolute',
    bottom: -32,
    right: -20,
    width: 150,
    height: 95,
    borderRadius: 75,
    backgroundColor: theme.colors.primary,
    opacity: 0.85,
  },
  leafLeft: {
    position: 'absolute',
    top: 52,
    left: 52,
    width: 22,
    height: 12,
    borderTopLeftRadius: 12,
    borderBottomRightRadius: 12,
    backgroundColor: theme.colors.primary,
    transform: [{ rotate: '-25deg' }],
  },
  leafRight: {
    position: 'absolute',
    top: 46,
    left: 70,
    width: 18,
    height: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 10,
    backgroundColor: theme.colors.secondary,
    transform: [{ rotate: '20deg' }],
  },
  detoxPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card.default,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    marginTop: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.card.border,
    ...theme.shadows.sm,
  },
  detoxDot: {
    width: 8,
    height: 8,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.status.success,
    marginRight: theme.spacing.xs,
  },
  detoxPillText: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },

  // Action Buttons
  actions: {
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  loginButton: {
    ...theme.styles.buttonPrimary,
    paddingVertical: theme.spacing.md,
  },
  loginButtonText: {
    ...theme.styles.buttonPrimaryText,
  },
  registerButton: {
    ...theme.styles.buttonSecondary,
    paddingVertical: theme.spacing.md,
  },
  registerButtonText: {
    ...theme.styles.buttonSecondaryText,
  },
});

export default WelcomeScreen;
