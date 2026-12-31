import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export const DashboardScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View>
          <Text style={styles.title}>Detox Dashboard</Text>
          <Text style={styles.subtitle}>
            Your screen-time insights and mindful streaks at a glance.
          </Text>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, theme.styles.cardCalmGreen]}>
              <Text style={styles.statValue}>2h 15m</Text>
              <Text style={styles.statLabel}>Screen-Free Today</Text>
            </View>
            <View style={[styles.statCard, theme.styles.cardSereneBlue]}>
              <Text style={styles.statValue}>5 Days</Text>
              <Text style={styles.statLabel}>Mindful Streak</Text>
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <AppButton
            title="Back to Home"
            variant="primary"
            onPress={() => navigation.navigate('Home')}
          />
          <AppButton
            title="Go to Profile"
            variant="secondary"
            onPress={() => navigation.navigate('Profile')}
          />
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
    paddingVertical: theme.spacing.xl,
    justifyContent: 'space-between',
  },
  title: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
    marginBottom: theme.spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
  },
  statValue: {
    ...theme.typography.h2,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.xxs,
  },
  statLabel: {
    ...theme.typography.caption,
  },
  actions: {
    gap: theme.spacing.sm,
  },
});

export default DashboardScreen;
