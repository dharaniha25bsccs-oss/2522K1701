import React, { useMemo, useState } from 'react';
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
import {
  generateRecommendations,
  UserWellbeingSnapshot,
} from '../services/recommendationService';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Recommendations'>;

const SAMPLE_SNAPSHOT: UserWellbeingSnapshot = {
  avgScreenHours: 2.4,
  topDistractingApp: 'Instagram',
  recentMood: 'Stressed',
  avgSleepHours: 7.1,
};

/**
 * MindfulMe — Personal Recommendations Screen
 * Displays AI-analyzed suggestions based on screen time, mood, and sleep.
 */
export const RecommendationsScreen: React.FC<Props> = () => {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const recommendations = useMemo(
    () => generateRecommendations(SAMPLE_SNAPSHOT),
    []
  );

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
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
            <Text style={styles.pillText}>PERSONALIZED FOR YOU</Text>
          </View>
          <Text style={styles.title}>Smart Recommendations</Text>
          <Text style={styles.subtitle}>
            Tailored detox activities and phone-use habits based on your recent
            screen time, mood, and sleep.
          </Text>
        </View>

        {/* Analyzed Signals */}
        <View style={styles.signalsCard}>
          <Text style={styles.signalsTitle}>Analyzed Patterns</Text>
          <Text style={styles.signalsText}>
            Screen Time: {SAMPLE_SNAPSHOT.avgScreenHours}h/day • Top App:{' '}
            {SAMPLE_SNAPSHOT.topDistractingApp} • Mood:{' '}
            {SAMPLE_SNAPSHOT.recentMood} • Sleep:{' '}
            {SAMPLE_SNAPSHOT.avgSleepHours}h/night
          </Text>
        </View>

        {/* Recommendations List */}
        <View style={styles.list}>
          {recommendations.map((rec) => {
            const isSaved = savedIds.includes(rec.id);
            return (
              <View key={rec.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>{rec.category}</Text>
                  </View>
                </View>

                <Text style={styles.recTitle}>{rec.title}</Text>
                <Text style={styles.recDescription}>{rec.description}</Text>

                <View style={styles.reasonBox}>
                  <Text style={styles.reasonText}>Why: {rec.reason}</Text>
                </View>

                <TouchableOpacity
                  style={[styles.tryButton, isSaved && styles.tryButtonSaved]}
                  onPress={() => toggleSave(rec.id)}
                >
                  <Text
                    style={[
                      styles.tryButtonText,
                      isSaved && styles.tryButtonTextSaved,
                    ]}
                  >
                    {isSaved ? 'Added to My Habits ✓' : 'Try This Habit'}
                  </Text>
                </TouchableOpacity>
              </View>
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
    marginBottom: theme.spacing.md,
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
  signalsCard: {
    ...theme.styles.cardSereneBlue,
    marginBottom: theme.spacing.lg,
  },
  signalsTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xxs,
  },
  signalsText: {
    ...theme.typography.caption,
    color: theme.colors.secondaryDark,
  },
  list: {
    gap: theme.spacing.md,
  },
  card: {
    ...theme.styles.cardElevated,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: theme.spacing.xs,
  },
  categoryBadge: {
    ...theme.styles.pillBlue,
  },
  categoryText: {
    ...theme.typography.caption,
    color: theme.colors.secondaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  recTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xs,
  },
  recDescription: {
    ...theme.typography.bodySecondary,
    marginBottom: theme.spacing.sm,
  },
  reasonBox: {
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  reasonText: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
  tryButton: {
    ...theme.styles.buttonPrimary,
    paddingVertical: theme.spacing.sm,
  },
  tryButtonSaved: {
    backgroundColor: theme.colors.primaryLight,
  },
  tryButtonText: {
    ...theme.styles.buttonPrimaryText,
  },
  tryButtonTextSaved: {
    color: theme.colors.primaryDark,
  },
});

export default RecommendationsScreen;
