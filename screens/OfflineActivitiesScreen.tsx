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

type Props = NativeStackScreenProps<RootStackParamList, 'OfflineActivities'>;

interface OfflineActivity {
  id: string;
  title: string;
  description: string;
  duration: string;
  tint: 'green' | 'blue';
}

const OFFLINE_ACTIVITIES: OfflineActivity[] = [
  {
    id: 'walking',
    title: 'Walking',
    description:
      'Step outside for a gentle stroll, notice your surroundings, and leave your phone in your pocket.',
    duration: '20 min',
    tint: 'green',
  },
  {
    id: 'reading',
    title: 'Reading Books',
    description:
      'Dive into a physical book or magazine to relax your eyes and deepen your focus.',
    duration: '30 min',
    tint: 'blue',
  },
  {
    id: 'sketching',
    title: 'Sketching',
    description:
      'Grab a notebook and pen to doodle, journal, or sketch something nearby.',
    duration: '25 min',
    tint: 'green',
  },
  {
    id: 'gardening',
    title: 'Gardening',
    description:
      'Water your plants, repot herbs, or spend quiet time tending to greenery.',
    duration: '30 min',
    tint: 'blue',
  },
  {
    id: 'meditation',
    title: 'Meditation',
    description:
      'Sit comfortably, close your eyes, and follow your breath to reset your mind.',
    duration: '15 min',
    tint: 'green',
  },
  {
    id: 'exercising',
    title: 'Exercising',
    description:
      'Do light stretching, yoga, or a bodyweight workout to boost your energy.',
    duration: '25 min',
    tint: 'blue',
  },
];

/**
 * MindfulMe — Offline Activities Screen
 * Suggests screen-free activities with descriptions and estimated durations.
 */
export const OfflineActivitiesScreen: React.FC<Props> = () => {
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>SCREEN-FREE IDEAS</Text>
          </View>
          <Text style={styles.title}>Offline Activities</Text>
          <Text style={styles.subtitle}>
            Replace scrolling with restorative, real-world moments.
          </Text>
        </View>

        <View style={styles.list}>
          {OFFLINE_ACTIVITIES.map((activity) => {
            const isDone = completedIds.includes(activity.id);
            return (
              <TouchableOpacity
                key={activity.id}
                style={[
                  activity.tint === 'green'
                    ? theme.styles.cardCalmGreen
                    : theme.styles.cardSereneBlue,
                  isDone && styles.cardDone,
                ]}
                activeOpacity={0.85}
                onPress={() => toggleComplete(activity.id)}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{activity.title}</Text>
                  <View style={styles.durationBadge}>
                    <Text style={styles.durationText}>{activity.duration}</Text>
                  </View>
                </View>

                <Text style={styles.cardDescription}>
                  {activity.description}
                </Text>

                <Text style={styles.tapHint}>
                  {isDone ? 'Completed ✓' : 'Tap to mark as done'}
                </Text>
              </TouchableOpacity>
            );
          })}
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
  pill: {
    ...theme.styles.pillGreen,
    marginBottom: theme.spacing.sm,
  },
  pillText: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  title: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
  },
  list: {
    gap: theme.spacing.md,
  },
  cardDone: {
    opacity: 0.72,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  cardTitle: {
    ...theme.typography.h3,
  },
  durationBadge: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.xxs,
    paddingHorizontal: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.card.border,
  },
  durationText: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  cardDescription: {
    ...theme.typography.bodySecondary,
    marginBottom: theme.spacing.sm,
  },
  tapHint: {
    ...theme.typography.caption,
    color: theme.colors.primary,
    fontWeight: theme.fontWeights.semibold,
  },
});

export default OfflineActivitiesScreen;
