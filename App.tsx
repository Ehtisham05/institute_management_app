import 'react-native-gesture-handler';
import 'expo-dev-client';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppNavigator } from './src/core/navigation/AppNavigator';
import { AppProviders } from './src/core/providers/AppProviders';

export default function App() {
  return (
    <AppProviders>
      <StatusBar style="auto" />
      <AppNavigator />
    </AppProviders>
  );
}
