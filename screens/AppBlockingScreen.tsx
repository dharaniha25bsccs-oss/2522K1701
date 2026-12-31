import React, { useState } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components';
import { RootStackParamList } from '../navigation/AppNavigator';
import {
  isWithinBlockingHours,
  requestAndroidBlockingPermissions,
} from '../services/appBlockingService';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'AppBlocking'>;

/**
 * MindfulMe — App Blocking Screen
 * Restricts selected distracting apps during user-defined hours,
 * with Android permission handling and an Emergency Unlock option.
 */
export const AppBlockingScreen: React.FC<Props> = () => {
  const [isEnabled, setIsEnabled] = useState(true);
  const [startTime, setStartTime] = useState('22:00');
  const [endTime, setEndTime] = useState('07:00');
  const [emergencyUnlockedUntil, setEmergencyUnlockedUntil] = useState<
    number | null
  >(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const isEmergencyActive =
    emergencyUnlockedUntil !== null && Date.now() < emergencyUnlockedUntil;

  const isCurrentlyBlocked =
    isEnabled &&
    !isEmergencyActive &&
    isWithinBlockingHours(startTime, endTime);

  const handleRequestPermissions = async () => {
    const opened = await requestAndroidBlockingPermissions();
    if (opened) {
      setStatusMessage(
        'Opened Android Usage Access settings. Enable MindfulMe to enforce app blocking.'
      );
    } else {
      setStatusMessage(
        'Android native usage-access settings are only available on Android devices.'
      );
    }
  };

  const handleEmergencyUnlock = () => {
    const unlockDurationMs = 15 * 60 * 1000; // 15 minutes
    setEmergencyUnlockedUntil(Date.now() + unlockDurationMs);
    setStatusMessage(
      'Emergency unlock active for 15 minutes. Apps will re-lock automatically.'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Status Card */}
        <View
          style={[
            styles.statusCard,
            isCurrentlyBlocked
              ? theme.styles.cardCalmGreen
              : theme.styles.cardSereneBlue,
          ]}
        >
          <View style={styles.pill}>
            <Text style={styles.pillText}>
              {isCurrentlyBlocked
                ? 'BLOCKING ACTIVE'
                : isEmergencyActive
                ? 'EMERGENCY UNLOCK (15M)'
                : 'SCHEDULED'}
            </Text>
          </View>
          <Text style={styles.title}>App Blocking</Text>
          <Text style={styles.subtitle}>
            Automatically restrict selected distracting apps during your focus
            or sleep hours.
          </Text>
        </View>

        {!!statusMessage && (
          <View style={styles.infoBanner}>
            <Text style={styles.infoBannerText}>{statusMessage}</Text>
          </View>
        )}

        {/* Enable/Disable Toggle */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.flex}>
              <Text style={styles.cardTitle}>Enable Scheduled Blocking</Text>
              <Text style={styles.cardSubtitle}>
                Blocks Instagram, YouTube, and selected apps
              </Text>
            </View>
            <Switch
              value={isEnabled}
              onValueChange={setIsEnabled}
              trackColor={{
                false: theme.colors.border.medium,
                true: theme.colors.primaryLight,
              }}
              thumbColor={
                isEnabled ? theme.colors.primary : theme.colors.text.muted
              }
            />
          </View>
        </View>

        {/* Start & End Time */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Blocking Hours (24h format)</Text>
          <View style={styles.timeRow}>
            <View style={styles.timeField}>
              <Text style={styles.timeLabel}>Start Time</Text>
              <TextInput
                style={styles.timeInput}
                value={startTime}
                onChangeText={setStartTime}
                placeholder="22:00"
                placeholderTextColor={theme.colors.text.muted}
                keyboardType="numbers-and-punctuation"
              />
            </View>
            <View style={styles.timeField}>
              <Text style={styles.timeLabel}>End Time</Text>
              <TextInput
                style={styles.timeInput}
                value={endTime}
                onChangeText={setEndTime}
                placeholder="07:00"
                placeholderTextColor={theme.colors.text.muted}
                keyboardType="numbers-and-punctuation"
              />
            </View>
          </View>
        </View>

        {/* Android Permissions */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Android System Permissions</Text>
          <Text style={styles.cardSubtitle}>
            {Platform.OS === 'android'
              ? 'Grant Usage Access & Display Over Other Apps to enforce blocking.'
              : 'On Android devices, Usage Access permission is used to detect and block distracting apps.'}
          </Text>
          <AppButton
            title="Grant Android Permissions"
            variant="secondary"
            onPress={handleRequestPermissions}
            style={styles.permissionButton}
          />
        </View>

        {/* Emergency Unlock */}
        <View style={styles.emergencyCard}>
          <Text style={styles.cardTitle}>Emergency Unlock</Text>
          <Text style={styles.cardSubtitle}>
            Need urgent access? Temporarily pause app blocking for 15 minutes.
          </Text>
          <AppButton
            title={
              isEmergencyActive
                ? 'Emergency Unlock Active (15m)'
                : 'Emergency Unlock (15 min)'
            }
            variant="primary"
            onPress={handleEmergencyUnlock}
            disabled={isEmergencyActive}
            style={styles.emergencyButton}
          />
        </View>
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
  statusCard: {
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
  infoBanner: {
    backgroundColor: theme.colors.status.infoBg,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.secondary,
  },
  infoBannerText: {
    ...theme.typography.bodySecondary,
    color: theme.colors.secondaryDark,
  },
  card: {
    ...theme.styles.card,
    marginBottom: theme.spacing.md,
  },
  emergencyCard: {
    ...theme.styles.cardElevated,
    borderWidth: 1,
    borderColor: theme.colors.status.warning,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xxs,
  },
  cardSubtitle: {
    ...theme.typography.bodySecondary,
  },
  timeRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
  timeField: {
    flex: 1,
  },
  timeLabel: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.xxs,
  },
  timeInput: {
    ...theme.styles.input,
    textAlign: 'center',
  },
  permissionButton: {
    marginTop: theme.spacing.md,
  },
  emergencyButton: {
    marginTop: theme.spacing.md,
    backgroundColor: theme.colors.status.warning,
  },
});

export default AppBlockingScreen;
