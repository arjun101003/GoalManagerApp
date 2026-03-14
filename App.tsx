import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GoalProvider } from './src/context';
import { AppNavigator } from './src/navigation';

export default function App() {
  return (
    <SafeAreaProvider>
      <GoalProvider>
        <StatusBar style="light" />
        <AppNavigator />
      </GoalProvider>
    </SafeAreaProvider>
  );
}
