import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components';
import { RootStackParamList } from '../navigation/AppNavigator';
import {
  calculateTotalMinutes,
  formatHoursMinutes,
  getInitialScreenTime,
  TrackedApp,
} from '../services/screenTimeService';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

/**
 * MindfulMe — Screen-Time Tracking & Statistics Dashboard
 * Records daily phone usage and time spent on selected distracting apps,
 * displaying total usage in hours and minutes.
 */
const PRESET_LIMITS = [
  { label: '1 hour', minutes: 60 },
  { label: '2 hours', minutes: 120 },
  { label: '3 hours', minutes: 180 },
];

export const DashboardScreen: React.FC<Props> = ({ navigation }) => {
  const [apps, setApps] = useState<TrackedApp[]>(
    () => getInitialScreenTime().apps
  );
  const [dailyLimitMinutes, setDailyLimitMinutes] = useState<number>(120);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customMinutesInput, setCustomMinutesInput] = useState('150');

  const totalMinutes = calculateTotalMinutes(apps);
  const usageRatio = dailyLimitMinutes > 0 ? totalMinutes / dailyLimitMinutes : 0;
  const isExceeded = usageRatio >= 1;
  const isApproaching = !isExceeded && usageRatio >= 0.8;

  const handleSelectPreset = (minutes: number) => {
    setIsCustomMode(false);
    setDailyLimitMinutes(minutes);
  };

  const handleApplyCustomLimit = () => {
    const parsed = parseInt(customMinutesInput, 10);
    if (!isNaN(parsed) && parsed > 0) {
      setDailyLimitMinutes(parsed);
    }
  };

  const toggleAppTracking = (id: string) => {
    setApps((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, isTracked: !app.isTracked } : app
      )
    );
  };

  const addUsageMinutes = (id: string, delta: number) => {
    setApps((prev) =>
      prev.map((app) =>
        app.id === id
          ? { ...app, minutesToday: Math.max(0, app.minutesToday + delta) }
          : app
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Total Daily Usage Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>DAILY SCREEN TIME</Text>
          </View>
          <Text style={styles.totalTime}>
            {formatHoursMinutes(totalMinutes)}
          </Text>
          <Text style={styles.summarySubtitle}>
            Daily limit: {formatHoursMinutes(dailyLimitMinutes)}
          </Text>
        </View>

        {/* Limit Warning / Exceeded Banner */}
        {isExceeded && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorBannerText}>
              Daily limit reached ({formatHoursMinutes(dailyLimitMinutes)}). Take a
              mindful break and unplug for a while.
            </Text>
          </View>
        )}
        {isApproaching && (
          <View style={styles.warningBanner}>
            <Text style={styles.warningBannerText}>
              Approaching your daily limit ({Math.round(usageRatio * 100)}% used).
              Consider winding down soon.
            </Text>
          </View>
        )}

        {/* Daily Screen-Time Limit Setting */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Screen-Time Limit</Text>
          <View style={styles.presetRow}>
            {PRESET_LIMITS.map((preset) => {
              const active = !isCustomMode && dailyLimitMinutes === preset.minutes;
              return (
                <TouchableOpacity
                  key={preset.minutes}
                  style={[styles.presetChip, active && styles.presetChipActive]}
                  onPress={() => handleSelectPreset(preset.minutes)}
                >
                  <Text
                    style={[
                      styles.presetChipText,
                      active && styles.presetChipTextActive,
                    ]}
                  >
                    {preset.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
            <TouchableOpacity
              style={[styles.presetChip, isCustomMode && styles.presetChipActive]}
              onPress={() => setIsCustomMode(true)}
            >
              <Text
                style={[
                  styles.presetChipText,
                  isCustomMode && styles.presetChipTextActive,
                ]}
              >
                Custom
              </Text>
            </TouchableOpacity>
          </View>

          {isCustomMode && (
            <View style={styles.customRow}>
              <TextInput
                style={styles.customInput}
                value={customMinutesInput}
                onChangeText={setCustomMinutesInput}
                keyboardType="number-pad"
                placeholder="Minutes (e.g. 90)"
                placeholderTextColor={theme.colors.text.muted}
              />
              <TouchableOpacity
                style={styles.applyButton}
                onPress={handleApplyCustomLimit}
              >
                <Text style={styles.applyButtonText}>Set</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Distracting Apps List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tracked Distracting Apps</Text>
          <Text style={styles.sectionSubtitle}>
            Toggle apps to include them in your daily detox tracking.
          </Text>

          {apps.map((app) => (
            <View key={app.id} style={styles.appCard}>
              <View style={styles.appHeader}>
                <View style={styles.appInfo}>
                  <Text style={styles.appName}>{app.name}</Text>
                  <Text style={styles.appCategory}>{app.category}</Text>
                </View>

                <Switch
                  value={app.isTracked}
                  onValueChange={() => toggleAppTracking(app.id)}
                  trackColor={{
                    false: theme.colors.border.medium,
                    true: theme.colors.primaryLight,
                  }}
                  thumbColor={
                    app.isTracked
                      ? theme.colors.primary
                      : theme.colors.text.muted
                  }
                />
              </View>

              <View style={styles.appFooter}>
                <Text style={styles.appDuration}>
                  {formatHoursMinutes(app.minutesToday)}
                </Text>

                {app.isTracked && (
                  <View style={styles.quickLogRow}>
                    <TouchableOpacity
                      style={styles.logChip}
                      onPress={() => addUsageMinutes(app.id, 15)}
                    >
                      <Text style={styles.logChipText}>+15m</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          ))}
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
  totalTime: {
    ...theme.typography.display,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.xs,
  },
  summarySubtitle: {
    ...theme.typography.bodySecondary,
    textAlign: 'center',
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xxs,
  },
  sectionSubtitle: {
    ...theme.typography.bodySecondary,
    marginBottom: theme.spacing.md,
  },
  appCard: {
    ...theme.styles.card,
    marginBottom: theme.spacing.sm,
  },
  appHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  appInfo: {
    flex: 1,
  },
  appName: {
    ...theme.typography.h3,
  },
  appCategory: {
    ...theme.typography.caption,
  },
  appFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: theme.spacing.xs,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  appDuration: {
    ...theme.typography.body,
    color: theme.colors.primary,
    fontWeight: theme.fontWeights.semibold,
  },
  quickLogRow: {
    flexDirection: 'row',
    gap: theme.spacing.xs,
  },
  logChip: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.xxs,
    paddingHorizontal: theme.spacing.sm,
  },
  logChipText: {
    ...theme.typography.caption,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  actions: {
    gap: theme.spacing.sm,
  },
  warningBanner: {
    backgroundColor: theme.colors.status.warningBg,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.status.warning,
  },
  warningBannerText: {
    ...theme.typography.bodySecondary,
    color: theme.colors.text.primary,
    fontWeight: theme.fontWeights.medium,
  },
  errorBanner: {
    backgroundColor: theme.colors.status.errorBg,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.status.error,
  },
  errorBannerText: {
    ...theme.typography.bodySecondary,
    color: theme.colors.status.error,
    fontWeight: theme.fontWeights.medium,
  },
  presetRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
    marginTop: theme.spacing.xs,
  },
  presetChip: {
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  presetChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  presetChipText: {
    ...theme.typography.caption,
    color: theme.colors.text.primary,
    fontWeight: theme.fontWeights.semibold,
  },
  presetChipTextActive: {
    color: theme.colors.white,
  },
  customRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  customInput: {
    ...theme.styles.input,
    flex: 1,
  },
  applyButton: {
    ...theme.styles.buttonPrimary,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  applyButtonText: {
    ...theme.styles.buttonPrimaryText,
  },
});

export default DashboardScreen;
