import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegistrationScreen from '../screens/RegistrationScreen';
import HomeScreen from '../screens/HomeScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DistractingAppsScreen from '../screens/DistractingAppsScreen';
import AppBlockingScreen from '../screens/AppBlockingScreen';
import ScheduledDetoxScreen from '../screens/ScheduledDetoxScreen';
import OfflineActivitiesScreen from '../screens/OfflineActivitiesScreen';
import DailyChallengesScreen from '../screens/DailyChallengesScreen';
import RewardsScreen from '../screens/RewardsScreen';
import FriendsScreen from '../screens/FriendsScreen';
import MoodTrackerScreen from '../screens/MoodTrackerScreen';
import SleepTrackerScreen from '../screens/SleepTrackerScreen';
import WeeklyInsightsScreen from '../screens/WeeklyInsightsScreen';
import RecommendationsScreen from '../screens/RecommendationsScreen';
import LoadingScreen from '../screens/LoadingScreen';
import { AuthProvider, useAuth } from '../context/AuthContext';
import theme from '../theme';

export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  Home: undefined;
  Dashboard: undefined;
  Profile: undefined;
  DistractingApps: undefined;
  AppBlocking: undefined;
  ScheduledDetox: undefined;
  OfflineActivities: undefined;
  DailyChallenges: undefined;
  Rewards: undefined;
  Friends: undefined;
  MoodTracker: undefined;
  SleepTracker: undefined;
  WeeklyInsights: undefined;
  Recommendations: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * MindfulMe — Root Navigation Setup
 * Connects Welcome, Login, Register, Home, Dashboard, and Profile screens.
 */
const RootNavigator: React.FC = () => {
  const { user, isLoading, login, register } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={user ? 'Home' : 'Welcome'}
        screenOptions={{
          animation: 'fade_from_bottom',
          headerStyle: {
            backgroundColor: theme.colors.background.primary,
          },
          headerTintColor: theme.colors.text.primary,
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: theme.colors.background.primary,
          },
        }}
      >
        <Stack.Screen name="Welcome" options={{ headerShown: false }}>
          {({ navigation }) => (
            <WelcomeScreen
              onLoginPress={() => navigation.navigate('Login')}
              onRegisterPress={() => navigation.navigate('Register')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Login" options={{ title: 'Login' }}>
          {({ navigation }) => (
            <LoginScreen
              onLogin={async (email, password) => {
                await login(email, password);
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'Home' }],
                });
              }}
              onNavigateToRegister={() => navigation.navigate('Register')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Register" options={{ title: 'Create Account' }}>
          {({ navigation }) => (
            <RegistrationScreen
              onRegister={async (data) => {
                await register(data);
                setTimeout(() => {
                  navigation.reset({
                    index: 0,
                    routes: [{ name: 'Home' }],
                  });
                }, 900);
              }}
              onNavigateToLogin={() => navigation.navigate('Login')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'MindfulMe' }}
        />

        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{ title: 'Dashboard' }}
        />

        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: 'Profile' }}
        />

        <Stack.Screen
          name="DistractingApps"
          component={DistractingAppsScreen}
          options={{ title: 'Distracting Apps' }}
        />

        <Stack.Screen
          name="AppBlocking"
          component={AppBlockingScreen}
          options={{ title: 'App Blocking' }}
        />

        <Stack.Screen
          name="ScheduledDetox"
          component={ScheduledDetoxScreen}
          options={{ title: 'Scheduled Detox' }}
        />

        <Stack.Screen
          name="OfflineActivities"
          component={OfflineActivitiesScreen}
          options={{ title: 'Offline Activities' }}
        />

        <Stack.Screen
          name="DailyChallenges"
          component={DailyChallengesScreen}
          options={{ title: 'Daily Challenges' }}
        />

        <Stack.Screen
          name="Rewards"
          component={RewardsScreen}
          options={{ title: 'Progress & Rewards' }}
        />

        <Stack.Screen
          name="Friends"
          component={FriendsScreen}
          options={{ title: 'Friends & Leaderboard' }}
        />

        <Stack.Screen
          name="MoodTracker"
          component={MoodTrackerScreen}
          options={{ title: 'Daily Mood Tracker' }}
        />

        <Stack.Screen
          name="SleepTracker"
          component={SleepTrackerScreen}
          options={{ title: 'Sleep Quality Tracker' }}
        />

        <Stack.Screen
          name="WeeklyInsights"
          component={WeeklyInsightsScreen}
          options={{ title: 'Weekly Insights' }}
        />

        <Stack.Screen
          name="Recommendations"
          component={RecommendationsScreen}
          options={{ title: 'Personal Recommendations' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export const AppNavigator: React.FC = () => (
  <AuthProvider>
    <RootNavigator />
  </AuthProvider>
);

export default AppNavigator;
