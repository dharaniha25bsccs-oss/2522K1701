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
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'MoodTracker'>;

interface MoodOption {
  id: string;
  label: string;
  emoji: string;
}

interface MoodEntry {
  id: string;
  mood: MoodOption;
  note?: string;
  timestamp: string;
}

const MOOD_OPTIONS: MoodOption[] = [
  { id: 'happy', label: 'Happy', emoji: '😊' },
  { id: 'calm', label: 'Calm', emoji: '😌' },
  { id: 'neutral', label: 'Neutral', emoji: '😐' },
  { id: 'sad', label: 'Sad', emoji: '😔' },
  { id: 'stressed', label: 'Stressed', emoji: '😣' },
];

/**
 * MindfulMe — Daily Mood Tracker Screen
 * Lets users record their daily mood with emojis and optional notes.
 */
export const MoodTrackerScreen: React.FC<Props> = () => {
  const [selectedMood, setSelectedMood] = useState<MoodOption>(MOOD_OPTIONS[1]);
  const [note, setNote] = useState('');
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const handleSaveMood = () => {
    const newEntry: MoodEntry = {
      id: `mood_${Date.now()}`,
      mood: selectedMood,
      note: note.trim() || undefined,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setEntries((prev) => [newEntry, ...prev]);
    setNote('');
    setSavedBanner(`Recorded "${selectedMood.label}" mood.`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>DAILY CHECK-IN</Text>
          </View>
          <Text style={styles.title}>How are you feeling?</Text>
          <Text style={styles.subtitle}>
            Track how your digital detox affects your mood and mental clarity.
          </Text>
        </View>

        {/* Emoji Mood Selector */}
        <View style={styles.moodRow}>
          {MOOD_OPTIONS.map((mood) => {
            const active = selectedMood.id === mood.id;
            return (
              <TouchableOpacity
                key={mood.id}
                style={[styles.moodChip, active && styles.moodChipActive]}
                onPress={() => setSelectedMood(mood)}
                activeOpacity={0.85}
              >
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                <Text
                  style={[styles.moodLabel, active && styles.moodLabelActive]}
                >
                  {mood.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Optional Note */}
        <View style={styles.card}>
          <Text style={styles.noteLabel}>Optional Note</Text>
          <TextInput
            style={styles.noteInput}
            placeholder="Write a quick reflection about your day..."
            placeholderTextColor={theme.colors.text.muted}
            value={note}
            onChangeText={setNote}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />

          <AppButton
            title="Save Mood"
            variant="primary"
            onPress={handleSaveMood}
            style={styles.saveButton}
          />
        </View>

        {!!savedBanner && (
          <View style={styles.successBanner}>
            <Text style={styles.successText}>{savedBanner}</Text>
          </View>
        )}

        {/* Recent Mood Entries */}
        {entries.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Today's Check-Ins</Text>
            <View style={styles.entryList}>
              {entries.map((entry) => (
                <View key={entry.id} style={styles.entryCard}>
                  <Text style={styles.entryEmoji}>{entry.mood.emoji}</Text>
                  <View style={styles.entryContent}>
                    <View style={styles.entryHeader}>
                      <Text style={styles.entryMood}>{entry.mood.label}</Text>
                      <Text style={styles.entryTime}>{entry.timestamp}</Text>
                    </View>
                    {!!entry.note && (
                      <Text style={styles.entryNote}>{entry.note}</Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}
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
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.lg,
  },
  moodChip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.card.default,
    borderWidth: 1,
    borderColor: theme.colors.card.border,
  },
  moodChipActive: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primary,
  },
  moodEmoji: {
    fontSize: 26,
    marginBottom: theme.spacing.xxs,
  },
  moodLabel: {
    ...theme.typography.caption,
    fontSize: 11,
    color: theme.colors.text.secondary,
  },
  moodLabelActive: {
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  card: {
    ...theme.styles.cardElevated,
    marginBottom: theme.spacing.md,
  },
  noteLabel: {
    ...theme.typography.bodySecondary,
    color: theme.colors.text.primary,
    fontWeight: theme.fontWeights.medium,
    marginBottom: theme.spacing.xs,
  },
  noteInput: {
    ...theme.styles.input,
    minHeight: 88,
    marginBottom: theme.spacing.md,
  },
  saveButton: {
    marginTop: theme.spacing.xxs,
  },
  successBanner: {
    backgroundColor: theme.colors.status.successBg,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.status.success,
  },
  successText: {
    ...theme.typography.bodySecondary,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeights.medium,
  },
  section: {
    marginTop: theme.spacing.xs,
  },
  sectionTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.sm,
  },
  entryList: {
    gap: theme.spacing.sm,
  },
  entryCard: {
    ...theme.styles.card,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  entryEmoji: {
    fontSize: 28,
    marginRight: theme.spacing.sm,
  },
  entryContent: {
    flex: 1,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xxs,
  },
  entryMood: {
    ...theme.typography.h3,
  },
  entryTime: {
    ...theme.typography.caption,
  },
  entryNote: {
    ...theme.typography.bodySecondary,
  },
});

export default MoodTrackerScreen;
