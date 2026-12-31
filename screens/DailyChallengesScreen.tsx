import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'DailyChallenges'>;

interface DetoxChallenge {
  id: string;
  title: string;
  points: number;
  completed: boolean;
}

const INITIAL_CHALLENGES: DetoxChallenge[] = [
  {
    id: 'no-phone-30',
    title: 'Stay away from your phone for 30 minutes',
    points: 50,
    completed: false,
  },
  {
    id: 'read-20',
    title: 'Read a book for 20 minutes',
    points: 40,
    completed: false,
  },
  {
    id: 'walk-15',
    title: 'Go for a 15-minute walk',
    points: 30,
    completed: false,
  },
  {
    id: 'bedtime-detox',
    title: 'No screens 30 minutes before bed',
    points: 60,
    completed: false,
  },
];

/**
 * MindfulMe — Daily Detox Challenges Screen
 * Lets users complete daily mindful challenges and earn points.
 */
export const DailyChallengesScreen: React.FC<Props> = () => {
  const [challenges, setChallenges] =
    useState<DetoxChallenge[]>(INITIAL_CHALLENGES);
  const [motivationalMessage, setMotivationalMessage] = useState<string | null>(
    null
  );

  const totalPoints = challenges.reduce(
    (sum, c) => (c.completed ? sum + c.points : sum),
    0
  );
  const completedCount = challenges.filter((c) => c.completed).length;

  const toggleChallenge = (id: string) => {
    setChallenges((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextCompleted = !item.completed;
        if (nextCompleted) {
          setMotivationalMessage(
            `Awesome job! You earned +${item.points} pts for "${item.title}". Every offline moment counts!`
          );
        }
        return { ...item, completed: nextCompleted };
      })
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Points Summary Card */}
        <View style={styles.pointsCard}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>DAILY CHALLENGES</Text>
          </View>
          <Text style={styles.pointsValue}>{totalPoints} pts</Text>
          <Text style={styles.pointsSubtitle}>
            {completedCount} of {challenges.length} challenges completed today
          </Text>
        </View>

        {!!motivationalMessage && (
          <View style={styles.motivationBanner}>
            <Text style={styles.motivationText}>{motivationalMessage}</Text>
          </View>
        )}

        {/* Challenges List */}
        <View style={styles.list}>
          {challenges.map((challenge) => (
            <View
              key={challenge.id}
              style={[
                styles.card,
                challenge.completed && theme.styles.cardCalmGreen,
              ]}
            >
              <View style={styles.cardTop}>
                <Text style={styles.challengeTitle}>{challenge.title}</Text>
                <View style={styles.pointsBadge}>
                  <Text style={styles.pointsBadgeText}>
                    +{challenge.points} pts
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={[
                  styles.completeButton,
                  challenge.completed && styles.completeButtonDone,
                ]}
                activeOpacity={0.85}
                onPress={() => toggleChallenge(challenge.id)}
              >
                <Text
                  style={[
                    styles.completeButtonText,
                    challenge.completed && styles.completeButtonTextDone,
                  ]}
                >
                  {challenge.completed ? 'Completed ✓' : 'Complete Challenge'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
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
  pointsCard: {
    ...theme.styles.cardSereneBlue,
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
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
  pointsValue: {
    ...theme.typography.display,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.xxs,
  },
  pointsSubtitle: {
    ...theme.typography.bodySecondary,
  },
  motivationBanner: {
    backgroundColor: theme.colors.status.successBg,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.status.success,
  },
  motivationText: {
    ...theme.typography.bodySecondary,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.medium,
  },
  list: {
    gap: theme.spacing.md,
  },
  card: {
    ...theme.styles.card,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  challengeTitle: {
    ...theme.typography.h3,
    flex: 1,
  },
  pointsBadge: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.xxs,
    paddingHorizontal: theme.spacing.sm,
  },
  pointsBadgeText: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  completeButton: {
    ...theme.styles.buttonPrimary,
    paddingVertical: theme.spacing.sm,
  },
  completeButtonDone: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  completeButtonText: {
    ...theme.styles.buttonPrimaryText,
  },
  completeButtonTextDone: {
    color: theme.colors.primaryDark,
  },
});

export default DailyChallengesScreen;
