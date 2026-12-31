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
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'DistractingApps'>;

type AppCategory = 'All' | 'Social' | 'Video' | 'Gaming';

interface DistractingAppItem {
  id: string;
  name: string;
  category: Exclude<AppCategory, 'All'>;
  selected: boolean;
}

const INITIAL_DISTRACTING_APPS: DistractingAppItem[] = [
  { id: 'instagram', name: 'Instagram', category: 'Social', selected: true },
  { id: 'youtube', name: 'YouTube', category: 'Video', selected: true },
  { id: 'facebook', name: 'Facebook', category: 'Social', selected: true },
  { id: 'tiktok', name: 'TikTok', category: 'Video', selected: false },
  { id: 'x', name: 'X (Twitter)', category: 'Social', selected: false },
  { id: 'pubg', name: 'PUBG Mobile', category: 'Gaming', selected: true },
  { id: 'candycrush', name: 'Candy Crush', category: 'Gaming', selected: false },
];

const CATEGORIES: AppCategory[] = ['All', 'Social', 'Video', 'Gaming'];

/**
 * MindfulMe — Distracting App Selection Screen
 * Allows users to select and manage distracting apps (Social, Video, Gaming).
 */
export const DistractingAppsScreen: React.FC<Props> = ({ navigation }) => {
  const [apps, setApps] = useState<DistractingAppItem[]>(
    INITIAL_DISTRACTING_APPS
  );
  const [selectedCategory, setSelectedCategory] = useState<AppCategory>('All');
  const [customAppName, setCustomAppName] = useState('');

  const selectedCount = apps.filter((a) => a.selected).length;

  const filteredApps =
    selectedCategory === 'All'
      ? apps
      : apps.filter((a) => a.category === selectedCategory);

  const toggleApp = (id: string) => {
    setApps((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, selected: !app.selected } : app
      )
    );
  };

  const handleAddCustomApp = () => {
    const trimmed = customAppName.trim();
    if (!trimmed) return;
    const newApp: DistractingAppItem = {
      id: `custom_${Date.now()}`,
      name: trimmed,
      category: selectedCategory === 'All' ? 'Social' : selectedCategory,
      selected: true,
    };
    setApps((prev) => [newApp, ...prev]);
    setCustomAppName('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Summary */}
        <View style={styles.header}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>
              {selectedCount} {selectedCount === 1 ? 'APP' : 'APPS'} SELECTED
            </Text>
          </View>
          <Text style={styles.title}>Distracting Apps</Text>
          <Text style={styles.subtitle}>
            Choose which apps MindfulMe should monitor and limit during your
            digital detox.
          </Text>
        </View>

        {/* Category Filter */}
        <View style={styles.categoryRow}>
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                style={[styles.categoryChip, active && styles.categoryChipActive]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    active && styles.categoryChipTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Add Custom App */}
        <View style={styles.addRow}>
          <TextInput
            style={styles.addInput}
            placeholder="Add another app (e.g. Reddit)"
            placeholderTextColor={theme.colors.text.muted}
            value={customAppName}
            onChangeText={setCustomAppName}
          />
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddCustomApp}
          >
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Apps List */}
        <View style={styles.list}>
          {filteredApps.map((app) => (
            <View
              key={app.id}
              style={[
                styles.appCard,
                app.selected && styles.appCardSelected,
              ]}
            >
              <View style={styles.appInfo}>
                <Text style={styles.appName}>{app.name}</Text>
                <Text style={styles.appCategory}>{app.category}</Text>
              </View>
              <Switch
                value={app.selected}
                onValueChange={() => toggleApp(app.id)}
                trackColor={{
                  false: theme.colors.border.medium,
                  true: theme.colors.primaryLight,
                }}
                thumbColor={
                  app.selected
                    ? theme.colors.primary
                    : theme.colors.text.muted
                }
              />
            </View>
          ))}
        </View>

        <AppButton
          title="Save Selection"
          variant="primary"
          onPress={() => navigation.goBack()}
        />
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
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.md,
  },
  categoryChip: {
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  categoryChipActive: {
    backgroundColor: theme.colors.secondary,
    borderColor: theme.colors.secondary,
  },
  categoryChipText: {
    ...theme.typography.caption,
    color: theme.colors.text.primary,
    fontWeight: theme.fontWeights.semibold,
  },
  categoryChipTextActive: {
    color: theme.colors.white,
  },
  addRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  addInput: {
    ...theme.styles.input,
    flex: 1,
  },
  addButton: {
    ...theme.styles.buttonPrimary,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  addButtonText: {
    ...theme.styles.buttonPrimaryText,
  },
  list: {
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  appCard: {
    ...theme.styles.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  appCardSelected: {
    backgroundColor: theme.colors.card.tintedGreen,
    borderColor: theme.colors.primaryLight,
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
});

export default DistractingAppsScreen;
