import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

interface QuickAction {
  id: string;
  title: string;
  subtitle: string;
  tint: 'green' | 'blue' | 'neutral';
  onPress: () => void;
}

/**
 * MindfulMe — Home Dashboard
 * Displays personalized welcome, today's screen-time usage vs. daily goal,
 * progress bar, detox streak, and quick-access navigation.
 */
export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuth();

  // Sample daily metrics (can be wired to live device/state data)
  const usedMinutes = 105; // 1h 45m
  const goalMinutes = 180; // 3h 00m
  const progressPercent = Math.min(
    Math.round((usedMinutes / goalMinutes) * 100),
    100
  );
  const detoxStreakDays = 5;

  const formatMinutes = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m.toString().padStart(2, '0')}m`;
  };

  const quickActions: QuickAction[] = [
    {
      id: 'challenges',
      title: 'Challenges',
      subtitle: 'Join a 24h unplug goal',
      tint: 'green',
      onPress: () => navigation.navigate('Dashboard'),
    },
    {
      id: 'statistics',
      title: 'Statistics',
      subtitle: 'Weekly usage & trends',
      tint: 'blue',
      onPress: () => navigation.navigate('Dashboard'),
    },
    {
      id: 'settings',
      title: 'App Settings',
      subtitle: 'Limits & preferences',
      tint: 'neutral',
      onPress: () => navigation.navigate('Profile'),
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Header */}
        <View style={styles.header}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>TODAY'S OVERVIEW</Text>
          </View>
          <Text style={styles.welcomeTitle}>
            Hello, {user?.name ?? 'Mindful Explorer'}
          </Text>
          <Text style={styles.welcomeSubtitle}>
            Take a mindful pause—you're staying well within your daily balance.
          </Text>
        </View>

        {/* Screen-Time Usage & Goal Card */}
        <View style={styles.usageCard}>
          <View style={styles.usageHeader}>
            <View>
              <Text style={styles.cardLabel}>Today's Screen Time</Text>
              <Text style={styles.usageValue}>{formatMinutes(usedMinutes)}</Text>
            </View>
            <View style={styles.goalBox}>
              <Text style={styles.cardLabel}>Daily Goal</Text>
              <Text style={styles.goalValue}>{formatMinutes(goalMinutes)}</Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${progressPercent}%` }]}
            />
          </View>

          <View style={styles.progressFooter}>
            <Text style={styles.progressText}>
              {progressPercent}% of daily limit used
            </Text>
            <Text style={styles.remainingText}>
              {formatMinutes(Math.max(goalMinutes - usedMinutes, 0))} remaining
            </Text>
          </View>
        </View>

        {/* Detox Streak Card */}
        <View style={styles.streakCard}>
          <View style={styles.streakLeft}>
            <View style={styles.streakPill}>
              <Text style={styles.streakPillText}>DETOX STREAK</Text>
            </View>
            <Text style={styles.streakTitle}>{detoxStreakDays} Days Strong</Text>
            <Text style={styles.streakSubtitle}>
              You've met your screen-time goal 5 days in a row.
            </Text>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakNumber}>{detoxStreakDays}</Text>
            <Text style={styles.streakUnit}>DAYS</Text>
          </View>
        </View>

        {/* Quick-Access Buttons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[
                  styles.quickCard,
                  action.tint === 'green' && theme.styles.cardCalmGreen,
                  action.tint === 'blue' && theme.styles.cardSereneBlue,
                  action.tint === 'neutral' && theme.styles.card,
                ]}
                activeOpacity={0.85}
                onPress={action.onPress}
              >
                <Text style={styles.quickTitle}>{action.title}</Text>
                <Text style={styles.quickSubtitle}>{action.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screenPadding,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
  },
  header: {
    marginBottom: theme.spacing.lg,
  },
  badge: {
    ...theme.styles.pillGreen,
    marginBottom: theme.spacing.sm,
  },
  badgeText: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  welcomeTitle: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.xs,
  },
  welcomeSubtitle: {
    ...theme.typography.bodySecondary,
  },

  // Usage & Goal Card
  usageCard: {
    ...theme.styles.cardElevated,
    marginBottom: theme.spacing.md,
  },
  usageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: theme.spacing.md,
  },
  cardLabel: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.xxs,
  },
  usageValue: {
    ...theme.typography.h1,
    color: theme.colors.primary,
  },
  goalBox: {
    alignItems: 'flex-end',
  },
  goalValue: {
    ...theme.typography.h3,
    color: theme.colors.secondary,
  },
  progressTrack: {
    height: 10,
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
    marginBottom: theme.spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
  },
  progressFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
  remainingText: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.semibold,
  },

  // Streak Card
  streakCard: {
    ...theme.styles.cardCalmGreen,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
  },
  streakLeft: {
    flex: 1,
    paddingRight: theme.spacing.md,
  },
  streakPill: {
    ...theme.styles.pillBlue,
    marginBottom: theme.spacing.xs,
  },
  streakPillText: {
    ...theme.typography.caption,
    color: theme.colors.secondaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  streakTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xxs,
  },
  streakSubtitle: {
    ...theme.typography.bodySecondary,
  },
  streakBadge: {
    width: 64,
    height: 64,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.white,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakNumber: {
    ...theme.typography.h2,
    color: theme.colors.primary,
    lineHeight: 24,
  },
  streakUnit: {
    ...theme.typography.caption,
    fontSize: 10,
    color: theme.colors.primaryDark,
  },

  // Quick Access
  section: {
    marginTop: theme.spacing.xs,
  },
  sectionTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.sm,
  },
  quickGrid: {
    gap: theme.spacing.sm,
  },
  quickCard: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
  },
  quickTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xxs,
  },
  quickSubtitle: {
    ...theme.typography.bodySecondary,
  },
});

export default HomeScreen;
