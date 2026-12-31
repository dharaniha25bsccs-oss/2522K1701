import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components';
import { RootStackParamList } from '../navigation/AppNavigator';
import { parseTimeToMinutes } from '../services/appBlockingService';
import { formatHoursMinutes } from '../services/screenTimeService';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'SleepTracker'>;

type SleepQuality = 'Poor' | 'Fair' | 'Good' | 'Restful';

interface SleepLog {
  day: string;
  durationMinutes: number;
  quality: SleepQuality;
}

const QUALITY_OPTIONS: SleepQuality[] = ['Poor', 'Fair', 'Good', 'Restful'];

const INITIAL_WEEKLY_LOGS: SleepLog[] = [
  { day: 'Mon', durationMinutes: 435, quality: 'Good' },
  { day: 'Tue', durationMinutes: 400, quality: 'Fair' },
  { day: 'Wed', durationMinutes: 465, quality: 'Restful' },
  { day: 'Thu', durationMinutes: 450, quality: 'Good' },
  { day: 'Fri', durationMinutes: 420, quality: 'Good' },
  { day: 'Sat', durationMinutes: 495, quality: 'Restful' },
  { day: 'Sun', durationMinutes: 480, quality: 'Restful' },
];

function calculateSleepDuration(bedtime: string, wakeTime: string): number {
  const bed = parseTimeToMinutes(bedtime);
  const wake = parseTimeToMinutes(wakeTime);
  if (wake >= bed) {
    return wake - bed;
  }
  return 24 * 60 - bed + wake;
}

/**
 * MindfulMe — Sleep Quality Tracker Screen
 * Lets users log bedtime, wake-up time, and sleep quality,
 * and displays daily and weekly sleep summaries.
 */
export const SleepTrackerScreen: React.FC<Props> = () => {
  const [bedtime, setBedtime] = useState('22:30');
  const [wakeTime, setWakeTime] = useState('06:45');
  const [quality, setQuality] = useState<SleepQuality>('Good');
  const [weeklyLogs, setWeeklyLogs] = useState<SleepLog[]>(INITIAL_WEEKLY_LOGS);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const todayDuration = calculateSleepDuration(bedtime, wakeTime);
  const weeklyAverageMinutes = Math.round(
    weeklyLogs.reduce((sum, l) => sum + l.durationMinutes, 0) / weeklyLogs.length
  );

  const handleSaveSleep = () => {
    setWeeklyLogs((prev) => {
      const updated = [...prev];
      updated[updated.length - 1] = {
        day: 'Today',
        durationMinutes: todayDuration,
        quality,
      };
      return updated;
    });
    setSavedMessage(
      `Saved: ${formatHoursMinutes(todayDuration)} (${quality})`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Daily Sleep Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>DAILY SLEEP SUMMARY</Text>
          </View>
          <Text style={styles.summaryValue}>
            {formatHoursMinutes(todayDuration)}
          </Text>
          <Text style={styles.summarySubtitle}>
            Quality: {quality} • {bedtime} – {wakeTime}
          </Text>
        </View>

        {/* Log Sleep Form */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Log Tonight's Sleep</Text>
          <View style={styles.timeRow}>
            <View style={styles.timeField}>
              <Text style={styles.label}>Bedtime</Text>
              <TextInput
                style={styles.input}
                value={bedtime}
                onChangeText={setBedtime}
                placeholder="22:30"
                placeholderTextColor={theme.colors.text.muted}
              />
            </View>
            <View style={styles.timeField}>
              <Text style={styles.label}>Wake-up Time</Text>
              <TextInput
                style={styles.input}
                value={wakeTime}
                onChangeText={setWakeTime}
                placeholder="06:45"
                placeholderTextColor={theme.colors.text.muted}
              />
            </View>
          </View>

          <Text style={styles.label}>Sleep Quality</Text>
          <View style={styles.qualityRow}>
            {QUALITY_OPTIONS.map((option) => {
              const active = quality === option;
              return (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.qualityChip,
                    active && styles.qualityChipActive,
                  ]}
                  onPress={() => setQuality(option)}
                >
                  <Text
                    style={[
                      styles.qualityText,
                      active && styles.qualityTextActive,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <AppButton
            title="Save Sleep Log"
            variant="primary"
            onPress={handleSaveSleep}
            style={styles.saveButton}
          />
          {!!savedMessage && (
            <Text style={styles.savedText}>{savedMessage}</Text>
          )}
        </View>

        {/* Weekly Sleep Summary */}
        <View style={styles.card}>
          <View style={styles.weeklyHeader}>
            <Text style={styles.cardTitle}>Weekly Sleep Summary</Text>
            <Text style={styles.weeklyAvg}>
              Avg: {formatHoursMinutes(weeklyAverageMinutes)}
            </Text>
          </View>

          <View style={styles.weeklyList}>
            {weeklyLogs.map((log) => (
              <View key={log.day} style={styles.weeklyRow}>
                <Text style={styles.dayText}>{log.day}</Text>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${Math.min(
                          Math.round((log.durationMinutes / 540) * 100),
                          100
                        )}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.durationText}>
                  {formatHoursMinutes(log.durationMinutes)}
                </Text>
              </View>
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
  summaryCard: {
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
  summaryValue: {
    ...theme.typography.display,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.xxs,
  },
  summarySubtitle: {
    ...theme.typography.bodySecondary,
  },
  card: {
    ...theme.styles.cardElevated,
    marginBottom: theme.spacing.md,
  },
  cardTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.sm,
  },
  timeRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  timeField: {
    flex: 1,
  },
  label: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.xxs,
  },
  input: {
    ...theme.styles.input,
    textAlign: 'center',
  },
  qualityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
    marginTop: theme.spacing.xxs,
    marginBottom: theme.spacing.md,
  },
  qualityChip: {
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  qualityChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  qualityText: {
    ...theme.typography.caption,
    color: theme.colors.text.primary,
    fontWeight: theme.fontWeights.semibold,
  },
  qualityTextActive: {
    color: theme.colors.white,
  },
  saveButton: {
    marginTop: theme.spacing.xxs,
  },
  savedText: {
    ...theme.typography.caption,
    color: theme.colors.status.success,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
    fontWeight: theme.fontWeights.semibold,
  },
  weeklyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  weeklyAvg: {
    ...theme.typography.caption,
    color: theme.colors.primary,
    fontWeight: theme.fontWeights.semibold,
  },
  weeklyList: {
    gap: theme.spacing.sm,
  },
  weeklyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  dayText: {
    ...theme.typography.caption,
    width: 38,
  },
  barTrack: {
    flex: 1,
    height: 8,
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: theme.colors.secondary,
    borderRadius: theme.borderRadius.full,
  },
  durationText: {
    ...theme.typography.caption,
    width: 52,
    textAlign: 'right',
    color: theme.colors.text.primary,
  },
});

export default SleepTrackerScreen;
