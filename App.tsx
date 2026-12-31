import React from 'react';
import { StatusBar } from 'react-native';
import { AppNavigator } from './navigation/AppNavigator';
import theme from './theme';

/**
 * MindfulMe — Root Application Entry Point
 */
export default function App() {
  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.colors.background.primary}
      />
      <AppNavigator />
    </>
  );
}
