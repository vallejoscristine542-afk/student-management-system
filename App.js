import React from 'react';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import { StudentProvider } from './src/context/StudentContext';

export default function App() {
  return (
    <StudentProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </StudentProvider>
  );
}