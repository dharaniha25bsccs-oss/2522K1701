import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'WeeklyInsights'>;

interface DayInsight {
  day: string;
  screenHours: number;
  detoxHours: number;
  challengesDone: number;
  mood: string;
  sleepHours: number;
}

const WEEKLY_DATA: DayInsight[] = [
  { day: 'Mon', screenHours: 3.2, detoxHours: 4.0, challengesDone: 2, mood: '😌 Calm', sleepHours: 7.2 },
  { day: 'Tue', screenHours: 2.5, detoxHours: 5.0, challengesDone: 3, mood: '😊 Happy', sleepHours: 7.5 },
  { day: 'Wed', screenHours: 1.8, detoxHours: 6.0, challengesDone: 3, mood: '😊 Happy', sleepHours: 8.0 },
  { day: 'Thu', screenHours: 3.8, detoxHours: 3.0, challengesDone: 1, mood: '😐 Neutral', sleepHours: 6.5 },
  { day: 'Fri', screenHours: 2.2, detoxHours: 5.5, challengesDone: 2, mood: '😌 Calm', sleepHours: 7.4 },
  { day: 'Sat', screenHours: 1.5, detoxHours: 7.0, challengesDone: 4, mood: '😊 Happy', sleepHours: 8.2 },
  { day: 'Sun', screenHours: 1.9, detoxHours: 6.5, challengesDone: 3, mood: '😌 Calm', sleepHours: 7.8 },
];

const MAX_HOURS = 8;

/**
 * MindfulMe — Weekly Insights Dashboard
 * Visualizes daily screen time, detox hours, completed challenges,
 * mood records, sleep quality, and usage-to-wellbeing correlations.
 */
export const WeeklyInsightsScreen: React.FC<Props> = () => {
  const totalChallenges = WEEKLY_DATA.reduce(
    (sum, d) => sum + d.challengesDone,
    0
  );
  const avgScreen = (
    WEEKLY_DATA.reduce((sum, d) => sum + d.screenHours, 0) / WEEKLY_DATA.length
  ).toFixed(1);
  const avgSleep = (
    WEEKLY_DATA.reduce((sum, d) => sum + d.sleepHours, 0) / WEEKLY_DATA.length
  ).toFixed(1);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>WEEKLY INSIGHTS</Text>
          </View>
          <Text style={styles.title}>Your Mindful Week</Text>
          <Text style={styles.subtitle}>
            See how your screen-time habits connect with your mood and sleep.
          </Text>
        </View>

        {/* Top KPI Row */}
        <View style={styles.kpiRow}>
          <View style={[styles.kpiCard, theme.styles.cardCalmGreen]}>
            <Text style={styles.kpiValue}>{avgScreen}h</Text>
            <Text style={styles.kpiLabel}>Avg Screen/Day</Text>
          </View>
          <View style={[styles.kpiCard, theme.styles.cardSereneBlue]}>
            <Text style={styles.kpiValue}>{avgSleep}h</Text>
            <Text style={styles.kpiLabel}>Avg Sleep/Night</Text>
          </View>
          <View style={[styles.kpiCard, theme.styles.card]}>
            <Text style={styles.kpiValue}>{totalChallenges}</Text>
            <Text style={styles.kpiLabel}>Challenges</Text>
          </View>
        </View>

        {/* Bar Chart: Screen Time vs Detox Hours */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Screen Time vs. Detox Hours</Text>
          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: theme.colors.secondary }]} />
              <Text style={styles.legendText}>Screen Time</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: theme.colors.primary }]} />
              <Text style={styles.legendText}>Detox Hours</Text>
            </View>
          </View>

          <View style={styles.chartContainer}>
            {WEEKLY_DATA.map((item) => (
              <View key={item.day} style={styles.chartColumn}>
                <View style={styles.barsGroup}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: `${Math.round((item.screenHours / MAX_HOURS) * 100)}%`,
                        backgroundColor: theme.colors.secondary,
                      },
                    ]}
                  />
                  <View
                    style={[
                      styles.bar,
                      {
                        height: `${Math.round((item.detoxHours / MAX_HOURS) * 100)}%`,
                        backgroundColor: theme.colors.primary,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.chartDay}>{item.day}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Mood & Sleep Comparison */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Mood & Sleep by Day</Text>
          <View style={styles.table}>
            {WEEKLY_DATA.map((item) => (
              <View key={item.day} style={styles.tableRow}>
                <Text style={styles.tableDay}>{item.day}</Text>
                <Text style={styles.tableMood}>{item.mood}</Text>
                <Text style={styles.tableSleep}>{item.sleepHours}h sleep</Text>
                <Text style={styles.tableScreen}>{item.screenHours}h screen</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Pattern Insight Card */}
        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>Pattern Insight</Text>
          <Text style={styles.insightBody}>
            On days with under 2 hours of distracting screen time (Wed, Sat,
            Sun), you averaged 8.0 hours of sleep and reported Happy or Calm
            moods.
          </Text>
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
    ...theme.styles.pillBlue,
    marginBottom: theme.spacing.sm,
  },
  pillText: {
    ...theme.typography.caption,
    color: theme.colors.secondaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  title: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  kpiCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.xs,
  },
  kpiValue: {
    ...theme.typography.h2,
    color: theme.colors.primaryDark,
  },
  kpiLabel: {
    ...theme.typography.caption,
    textAlign: 'center',
  },
  card: {
    ...theme.styles.cardElevated,
    marginBottom: theme.spacing.md,
  },
  cardTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.sm,
  },
  legendRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xxs,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: theme.borderRadius.full,
  },
  legendText: {
    ...theme.typography.caption,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
    paddingTop: theme.spacing.sm,
  },
  chartColumn: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
    justifyContent: 'flex-end',
  },
  barsGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
    height: 110,
  },
  bar: {
    width: 10,
    borderRadius: theme.borderRadius.xs,
    minHeight: 6,
  },
  chartDay: {
    ...theme.typography.caption,
    marginTop: theme.spacing.xs,
  },
  table: {
    gap: theme.spacing.xs,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  tableDay: {
    ...theme.typography.caption,
    width: 34,
    fontWeight: theme.fontWeights.semibold,
  },
  tableMood: {
    ...theme.typography.caption,
    flex: 1,
  },
  tableSleep: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    width: 68,
    textAlign: 'right',
  },
  tableScreen: {
    ...theme.typography.caption,
    color: theme.colors.secondaryDark,
    width: 72,
    textAlign: 'right',
  },
  insightCard: {
    ...theme.styles.cardCalmGreen,
  },
  insightTitle: {
    ...theme.typography.h3,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.xs,
  },
  insightBody: {
    ...theme.typography.bodySecondary,
  },
});

export default WeeklyInsightsScreen;
