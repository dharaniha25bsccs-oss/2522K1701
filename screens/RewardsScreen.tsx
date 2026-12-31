import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Rewards'>;

interface BadgeItem {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

const BADGES: BadgeItem[] = [
  {
    id: 'first-unplug',
    title: 'First Unplug',
    description: 'Completed your first 30-minute phone-free challenge',
    unlocked: true,
  },
  {
    id: 'bookworm',
    title: 'Mindful Reader',
    description: 'Read a book for 20 minutes offline',
    unlocked: true,
  },
  {
    id: 'streak-5',
    title: '5-Day Streak',
    description: 'Met your daily screen-time goal 5 days in a row',
    unlocked: true,
  },
  {
    id: 'detox-master',
    title: 'Detox Master',
    description: 'Reach 500 mindful points',
    unlocked: false,
  },
];

function getAchievementLevel(points: number): {
  level: string;
  nextThreshold: number;
} {
  if (points >= 500) return { level: 'Detox Master', nextThreshold: 1000 };
  if (points >= 200) return { level: 'Calm Explorer', nextThreshold: 500 };
  return { level: 'Mindful Beginner', nextThreshold: 200 };
}

/**
 * MindfulMe — Progress & Rewards Screen
 * Displays points, achievement level, daily streak, and earned badges.
 */
export const RewardsScreen: React.FC<Props> = ({ navigation }) => {
  const totalPoints = 240;
  const dailyStreak = 5;
  const { level, nextThreshold } = getAchievementLevel(totalPoints);
  const levelProgress = Math.min(
    Math.round((totalPoints / nextThreshold) * 100),
    100
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Level & Points Card */}
        <View style={styles.heroCard}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>ACHIEVEMENT LEVEL</Text>
          </View>
          <Text style={styles.levelTitle}>{level}</Text>
          <Text style={styles.pointsText}>{totalPoints} Mindful Points</Text>

          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${levelProgress}%` }]}
            />
          </View>
          <Text style={styles.progressLabel}>
            {nextThreshold - totalPoints} pts to next level
          </Text>
        </View>

        {/* Daily Streak Card */}
        <View style={styles.streakCard}>
          <View>
            <Text style={styles.streakLabel}>Current Daily Streak</Text>
            <Text style={styles.streakValue}>{dailyStreak} Days</Text>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakBadgeText}>Keep Going!</Text>
          </View>
        </View>

        {/* Badges Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Badges</Text>
          <View style={styles.badgeList}>
            {BADGES.map((badge) => (
              <View
                key={badge.id}
                style={[
                  styles.badgeCard,
                  badge.unlocked
                    ? theme.styles.cardCalmGreen
                    : styles.badgeLocked,
                ]}
              >
                <View style={styles.badgeHeader}>
                  <Text style={styles.badgeTitle}>{badge.title}</Text>
                  <Text
                    style={[
                      styles.badgeStatus,
                      badge.unlocked && styles.badgeStatusUnlocked,
                    ]}
                  >
                    {badge.unlocked ? 'Unlocked ✓' : 'Locked'}
                  </Text>
                </View>
                <Text style={styles.badgeDescription}>{badge.description}</Text>
              </View>
            ))}
          </View>
        </View>

        <AppButton
          title="View Daily Challenges"
          variant="primary"
          onPress={() => navigation.navigate('DailyChallenges')}
        />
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
  heroCard: {
    ...theme.styles.cardSereneBlue,
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  pill: {
    ...theme.styles.pillBlue,
    alignSelf: 'center',
    marginBottom: theme.spacing.sm,
  },
  pillText: {
    ...theme.typography.caption,
    color: theme.colors.secondaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  levelTitle: {
    ...theme.typography.h1,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.xxs,
  },
  pointsText: {
    ...theme.typography.h3,
    color: theme.colors.secondary,
    marginBottom: theme.spacing.md,
  },
  progressTrack: {
    width: '100%',
    height: 10,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
    marginBottom: theme.spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
  },
  progressLabel: {
    ...theme.typography.caption,
  },
  streakCard: {
    ...theme.styles.cardElevated,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
  },
  streakLabel: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.xxs,
  },
  streakValue: {
    ...theme.typography.h2,
    color: theme.colors.primary,
  },
  streakBadge: {
    ...theme.styles.pillGreen,
  },
  streakBadgeText: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.sm,
  },
  badgeList: {
    gap: theme.spacing.sm,
  },
  badgeCard: {
    padding: theme.spacing.md,
  },
  badgeLocked: {
    ...theme.styles.card,
    opacity: 0.65,
  },
  badgeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xxs,
  },
  badgeTitle: {
    ...theme.typography.h3,
  },
  badgeStatus: {
    ...theme.typography.caption,
    color: theme.colors.text.muted,
  },
  badgeStatusUnlocked: {
    color: theme.colors.status.success,
    fontWeight: theme.fontWeights.semibold,
  },
  badgeDescription: {
    ...theme.typography.bodySecondary,
  },
});

export default RewardsScreen;
