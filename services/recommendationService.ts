/**
 * MindfulMe — Personalized Recommendation Engine
 * Analyzes screen-time patterns, mood entries, and sleep records
 * to suggest tailored digital detox activities and healthy habits.
 */

export interface UserWellbeingSnapshot {
  avgScreenHours: number;
  topDistractingApp: string;
  recentMood: 'Happy' | 'Calm' | 'Neutral' | 'Sad' | 'Stressed';
  avgSleepHours: number;
}

export interface PersonalRecommendation {
  id: string;
  category: 'Sleep' | 'Focus' | 'Mood' | 'Habit';
  title: string;
  description: string;
  reason: string;
}

export function generateRecommendations(
  snapshot: UserWellbeingSnapshot
): PersonalRecommendation[] {
  const recommendations: PersonalRecommendation[] = [];

  if (snapshot.avgSleepHours < 7.5) {
    recommendations.push({
      id: 'sleep-wind-down',
      category: 'Sleep',
      title: 'Start a 45-Minute Bedtime Detox',
      description:
        'Enable Sleep Time blocking at 21:45 and swap late-night scrolling for a physical book.',
      reason: `Your average sleep is ${snapshot.avgSleepHours.toFixed(
        1
      )}h. Reducing blue light before bed can deepen rest.`,
    });
  }

  if (
    snapshot.recentMood === 'Stressed' ||
    snapshot.recentMood === 'Sad' ||
    snapshot.recentMood === 'Neutral'
  ) {
    recommendations.push({
      id: 'mood-walk',
      category: 'Mood',
      title: 'Take a 15-Minute Phone-Free Walk',
      description:
        'Leave your phone behind and step outside for fresh air and gentle movement.',
      reason: `Based on your recent "${snapshot.recentMood}" mood check-in, offline movement helps reset stress.`,
    });
  }

  if (snapshot.avgScreenHours >= 2.0) {
    recommendations.push({
      id: 'app-limit',
      category: 'Focus',
      title: `Set a 30-Minute Cap on ${snapshot.topDistractingApp}`,
      description: `Use App Blocking to pause ${snapshot.topDistractingApp} during your peak focus hours.`,
      reason: `${snapshot.topDistractingApp} is your top distracting app this week (${snapshot.avgScreenHours.toFixed(
        1
      )}h/day total).`,
    });
  }

  recommendations.push({
    id: 'morning-habit',
    category: 'Habit',
    title: 'Phone-Free First 20 Minutes',
    description:
      'Wait 20 minutes after waking up before checking notifications or social feeds.',
    reason: 'Starting the morning offline builds a calmer baseline for the day.',
  });

  return recommendations;
}
