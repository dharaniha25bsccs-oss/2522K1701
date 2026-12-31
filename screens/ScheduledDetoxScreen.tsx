import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components';
import { RootStackParamList } from '../navigation/AppNavigator';
import { isWithinBlockingHours } from '../services/appBlockingService';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'ScheduledDetox'>;

interface DetoxSchedule {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  isEnabled: boolean;
}

const INITIAL_SCHEDULES: DetoxSchedule[] = [
  {
    id: 'study',
    title: 'Study Time',
    description: 'Deep focus with distracting apps paused',
    startTime: '09:00',
    endTime: '12:00',
    isEnabled: true,
  },
  {
    id: 'family',
    title: 'Family Time',
    description: 'Present, screen-free evenings together',
    startTime: '18:30',
    endTime: '20:30',
    isEnabled: true,
  },
  {
    id: 'sleep',
    title: 'Sleep Time',
    description: 'Wind down and rest without notifications',
    startTime: '22:00',
    endTime: '07:00',
    isEnabled: true,
  },
];

/**
 * MindfulMe — Scheduled Digital Detox Screen
 * Lets users schedule Study Time, Family Time, and Sleep Time sessions
 * and automatically activates restrictions during active schedules.
 */
export const ScheduledDetoxScreen: React.FC<Props> = ({ navigation }) => {
  const [schedules, setSchedules] =
    useState<DetoxSchedule[]>(INITIAL_SCHEDULES);

  const toggleSchedule = (id: string) => {
    setSchedules((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isEnabled: !item.isEnabled } : item
      )
    );
  };

  const activeNowCount = schedules.filter(
    (s) => s.isEnabled && isWithinBlockingHours(s.startTime, s.endTime)
  ).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>
              {activeNowCount > 0
                ? `${activeNowCount} SCHEDULE ACTIVE NOW`
                : 'AUTO-RESTRICTIONS READY'}
            </Text>
          </View>
          <Text style={styles.title}>Scheduled Detox</Text>
          <Text style={styles.subtitle}>
            Set recurring focus windows. Restrictions activate automatically
            during your selected schedules.
          </Text>
        </View>

        {/* Schedule Cards */}
        <View style={styles.list}>
          {schedules.map((schedule) => {
            const isActiveNow =
              schedule.isEnabled &&
              isWithinBlockingHours(schedule.startTime, schedule.endTime);

            return (
              <View
                key={schedule.id}
                style={[
                  styles.card,
                  isActiveNow && theme.styles.cardCalmGreen,
                ]}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.flex}>
                    <Text style={styles.cardTitle}>{schedule.title}</Text>
                    <Text style={styles.cardSubtitle}>
                      {schedule.description}
                    </Text>
                  </View>
                  <Switch
                    value={schedule.isEnabled}
                    onValueChange={() => toggleSchedule(schedule.id)}
                    trackColor={{
                      false: theme.colors.border.medium,
                      true: theme.colors.primaryLight,
                    }}
                    thumbColor={
                      schedule.isEnabled
                        ? theme.colors.primary
                        : theme.colors.text.muted
                    }
                  />
                </View>

                <View style={styles.cardFooter}>
                  <Text style={styles.timeText}>
                    {schedule.startTime} – {schedule.endTime}
                  </Text>
                  <Text
                    style={[
                      styles.statusText,
                      isActiveNow && styles.statusTextActive,
                    ]}
                  >
                    {isActiveNow
                      ? 'Restrictions Active'
                      : schedule.isEnabled
                      ? 'Scheduled'
                      : 'Paused'}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        <AppButton
          title="Back to Home"
          variant="primary"
          onPress={() => navigation.navigate('Home')}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    paddingRight: theme.spacing.sm,
  },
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
  list: {
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  card: {
    ...theme.styles.card,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  cardTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xxs,
  },
  cardSubtitle: {
    ...theme.typography.bodySecondary,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: theme.spacing.xs,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  timeText: {
    ...theme.typography.body,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  statusText: {
    ...theme.typography.caption,
    color: theme.colors.text.muted,
  },
  statusTextActive: {
    color: theme.colors.status.success,
    fontWeight: theme.fontWeights.semibold,
  },
});

export default ScheduledDetoxScreen;
