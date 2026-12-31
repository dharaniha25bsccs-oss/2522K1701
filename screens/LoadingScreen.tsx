import React from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import theme from '../theme';

/**
 * MindfulMe — Loading Screen
 * Displayed while checking persistent authentication status on startup.
 */
export const LoadingScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>MINDULME</Text>
        </View>
        <ActivityIndicator
          size="large"
          color={theme.colors.primary}
          style={styles.spinner}
        />
        <Text style={styles.message}>Checking your session...</Text>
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.screenPadding,
  },
  badge: {
    ...theme.styles.pillGreen,
    alignSelf: 'center',
    marginBottom: theme.spacing.lg,
  },
  badgeText: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    letterSpacing: 1.2,
    fontWeight: theme.fontWeights.semibold,
  },
  spinner: {
    marginBottom: theme.spacing.md,
  },
  message: {
    ...theme.typography.bodySecondary,
  },
});

export default LoadingScreen;
