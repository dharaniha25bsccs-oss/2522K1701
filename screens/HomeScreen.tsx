import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>TODAY'S FOCUS</Text>
          </View>
          <Text style={styles.title}>Welcome to MindfulMe</Text>
          <Text style={styles.subtitle}>
            Stay present, track your screen-free time, and nurture your calm.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Daily Digital Detox</Text>
          <Text style={styles.cardBody}>
            You're doing great. Check your progress on the Dashboard or manage
            your preferences in your Profile.
          </Text>
        </View>

        <View style={styles.actions}>
          <AppButton
            title="Go to Dashboard"
            variant="primary"
            onPress={() => navigation.navigate('Dashboard')}
          />
          <AppButton
            title="View Profile"
            variant="secondary"
            onPress={() => navigation.navigate('Profile')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.screenPadding,
    paddingVertical: theme.spacing.xl,
    justifyContent: 'space-between',
  },
  header: {
    marginTop: theme.spacing.md,
  },
  badge: {
    ...theme.styles.pillGreen,
    marginBottom: theme.spacing.sm,
  },
  badgeText: {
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
  card: {
    ...theme.styles.cardCalmGreen,
  },
  cardTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xs,
  },
  cardBody: {
    ...theme.typography.bodySecondary,
  },
  actions: {
    gap: theme.spacing.sm,
  },
});

export default HomeScreen;
