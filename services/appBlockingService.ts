import { Linking, Platform } from 'react-native';

/**
 * MindfulMe — App Blocking Service
 * Manages scheduled app-blocking hours, Android permission requests,
 * and emergency unlock state.
 */

export interface BlockingSchedule {
  isEnabled: boolean;
  startTime: string; // "HH:MM" 24-hour format, e.g. "22:00"
  endTime: string;   // "HH:MM" 24-hour format, e.g. "07:00"
  emergencyUnlockedUntil: number | null;
}

export function parseTimeToMinutes(timeStr: string): number {
  const [hStr, mStr] = timeStr.split(':');
  const h = parseInt(hStr ?? '0', 10);
  const m = parseInt(mStr ?? '0', 10);
  if (isNaN(h) || isNaN(m)) return 0;
  return Math.max(0, Math.min(23, h)) * 60 + Math.max(0, Math.min(59, m));
}

/**
 * Checks whether the current time falls inside [startTime, endTime],
 * supporting overnight ranges (e.g. 22:00 -> 07:00).
 */
export function isWithinBlockingHours(
  startTime: string,
  endTime: string,
  now: Date = new Date()
): boolean {
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const start = parseTimeToMinutes(startTime);
  const end = parseTimeToMinutes(endTime);

  if (start <= end) {
    return currentMinutes >= start && currentMinutes < end;
  }
  // Overnight schedule
  return currentMinutes >= start || currentMinutes < end;
}

/**
 * Opens Android Usage Access / App Settings so the user can grant
 * PACKAGE_USAGE_STATS and SYSTEM_ALERT_WINDOW permissions for app blocking.
 */
export async function requestAndroidBlockingPermissions(): Promise<boolean> {
  if (Platform.OS !== 'android') {
    return false;
  }
  try {
    await Linking.sendIntent('android.settings.USAGE_ACCESS_SETTINGS');
    return true;
  } catch {
    await Linking.openSettings();
    return true;
  }
}
