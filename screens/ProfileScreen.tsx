import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components';
import { useAuth } from '../context/AuthContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Welcome' }],
    });
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View>
          <Text style={styles.title}>Your Profile</Text>
          <Text style={styles.subtitle}>
            Manage your MindfulMe account and detox goals.
          </Text>

          <View style={styles.card}>
            <Text style={styles.name}>{user?.name ?? 'Mindful Explorer'}</Text>
            <Text style={styles.email}>
              {user?.email ?? 'explorer@mindfulme.app'}
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <AppButton
            title="Back to Home"
            variant="secondary"
            onPress={() => navigation.navigate('Home')}
          />
          <AppButton
            title="Log Out"
            variant="ghost"
            onPress={handleLogout}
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
  title: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
    marginBottom: theme.spacing.lg,
  },
  card: {
    ...theme.styles.cardElevated,
  },
  name: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xxs,
  },
  email: {
    ...theme.typography.bodySecondary,
  },
  actions: {
    gap: theme.spacing.sm,
  },
});

export default ProfileScreen;
