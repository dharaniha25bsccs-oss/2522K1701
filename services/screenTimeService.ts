/**
 * MindfulMe — Screen-Time Tracking Service
 * Tracks daily phone usage and time spent on selected distracting apps.
 */

export interface TrackedApp {
  id: string;
  name: string;
  category: string;
  minutesToday: number;
  isTracked: boolean;
}

export interface DailyScreenTime {
  date: string;
  totalMinutes: number;
  apps: TrackedApp[];
}

export function formatHoursMinutes(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
}

const INITIAL_APPS: TrackedApp[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    category: 'Social',
    minutesToday: 42,
    isTracked: true,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    category: 'Video',
    minutesToday: 38,
    isTracked: true,
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    category: 'Short Video',
    minutesToday: 25,
    isTracked: true,
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    category: 'Social',
    minutesToday: 15,
    isTracked: false,
  },
];

export function getInitialScreenTime(): DailyScreenTime {
  const today = new Date().toISOString().slice(0, 10);
  const totalMinutes = INITIAL_APPS.reduce(
    (sum, app) => (app.isTracked ? sum + app.minutesToday : sum),
    0
  );
  return {
    date: today,
    totalMinutes,
    apps: INITIAL_APPS,
  };
}

export function calculateTotalMinutes(apps: TrackedApp[]): number {
  return apps.reduce(
    (sum, app) => (app.isTracked ? sum + app.minutesToday : sum),
    0
  );
}
